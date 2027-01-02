import * as Location from "expo-location";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { ApiError } from "../../src/api/apiClient";
import { createTrip } from "../../src/api/tripsApi";
import { createVehicle, getMyVehicles } from "../../src/api/vehiclesApi";
import { AppHeader } from "../../src/components/AppHeader";
import { Input } from "../../src/components/Input";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { publishStyles as styles } from "../../src/styles/tabs/publish.styles";
import { theme } from "../../src/theme";
import type { Vehicule } from "../../src/types/vehicle.types";
import { formatTime, maskDate, maskTime, parseDateTime, toApiDateTime } from "../../src/utils/dateUtils";
import { geocode, getCurrentAddress } from "../../src/utils/locationUtils";

const EMPTY_FORM = {
  depart: "",
  arrivee: "CESI Arras",
  date: "",
  heure: "",
  duree: "25",
  places: "",
};

export default function PublishScreen() {
  const [vehicule, setVehicule] = useState<Vehicule | null>(null);
  const [marque, setMarque] = useState("");
  const [modele, setModele] = useState("");
  const [capacite, setCapacite] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Explique pourquoi on demande la position, avant la demande du téléphone
  useEffect(() => {
    Location.getForegroundPermissionsAsync().then(({ status }) => {
      if (status === "undetermined") {
        router.push("/trips/location");
      }
    });
  }, []);


  useFocusEffect(
    useCallback(() => {
      getMyVehicles()
        .then((vehicules) => setVehicule(vehicules[0] ?? null))
        .catch(() => setMessage("Impossible de charger votre véhicule."));
    }, [])
  );

  function update(field: keyof typeof EMPTY_FORM, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleLocate() {
    setMessage("Recherche de votre position...");
    try {
      update("depart", await getCurrentAddress());
      setMessage("");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Position indisponible.");
    }
  }

  async function handleAddVehicle() {
    const places = Number(capacite);
    if (!marque.trim() || !modele.trim() || !Number.isInteger(places) || places < 1) {
      setMessage("Remplissez la marque, le modèle et le nombre de places.");
      return;
    }

    setSubmitting(true);
    setMessage("");
    try {
      setVehicule(await createVehicle(marque.trim(), modele.trim(), places));
    } catch {
      setMessage("Impossible d'ajouter le véhicule.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePublish(voiture: Vehicule) {
    const depart = parseDateTime(form.date, form.heure);
    const duree = Number(form.duree);
    const places = Number(form.places);

    if (!form.depart.trim() || !form.arrivee.trim()) {
      return setMessage("Saisissez le départ et l'arrivée.");
    }
    if (!depart || depart <= new Date()) {
      return setMessage("Saisissez une date et une heure à venir.");
    }
    if (!Number.isInteger(duree) || duree < 1) {
      return setMessage("Saisissez la durée en minutes.");
    }
    if (!Number.isInteger(places) || places < 1 || places > voiture.placesPassagers) {
      return setMessage(`Choisissez entre 1 et ${voiture.placesPassagers} places.`);
    }

    setSubmitting(true);
    setMessage("");
    try {
      const from = await geocode(form.depart);
      const to = await geocode(form.arrivee);
      await createTrip({
        adresseDepart: form.depart.trim(),
        latitudeDepart: from.latitude,
        longitudeDepart: from.longitude,
        adresseArrivee: form.arrivee.trim(),
        latitudeArrivee: to.latitude,
        longitudeArrivee: to.longitude,
        departPrevuLe: toApiDateTime(depart),
        arriveePrevueLe: toApiDateTime(new Date(depart.getTime() + duree * 60000)),
        placesProposees: places,
        idVehicule: voiture.idVehicule,
      });
      setForm(EMPTY_FORM);
      setMessage("Votre trajet est publié.");
    } catch (e) {
      setMessage(
        e instanceof Error && !(e instanceof ApiError) ? e.message : "La publication a échoué."
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Heure d'arrivée affichée avant de publier
  const saisie = parseDateTime(form.date, form.heure);
  const arrivee =
    saisie && Number(form.duree) > 0
      ? formatTime(toApiDateTime(new Date(saisie.getTime() + Number(form.duree) * 60000)))
      : null;

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
    >
      {vehicule ? (
        <>
          <AppHeader title="Proposer un trajet" subtitle="Renseignez les détails avant de publier." />

          <Input label="Départ" value={form.depart} onChangeText={(v) => update("depart", v)} />
          <Pressable onPress={handleLocate}>
            <Text style={styles.link}>Utiliser ma position actuelle</Text>
          </Pressable>
          <Input label="Arrivée" value={form.arrivee} onChangeText={(v) => update("arrivee", v)} />

          <View style={styles.row}>
            <View style={styles.half}>
              <Input label="Date" placeholder="JJ/MM/AAAA" value={form.date} onChangeText={(v) => update("date", maskDate(v))} keyboardType="number-pad" />
            </View>
            <View style={styles.half}>
              <Input label="Heure de départ" placeholder="08:10" value={form.heure} onChangeText={(v) => update("heure", maskTime(v))} keyboardType="number-pad" />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.large}>
              <Input label="Véhicule" value={`${vehicule.marque} ${vehicule.modele}`} editable={false} />
            </View>
            <View style={styles.half}>
              <Input label="Places" value={form.places} onChangeText={(v) => update("places", v)} keyboardType="number-pad" />
            </View>
          </View>

          <Input label="Durée en minutes" value={form.duree} onChangeText={(v) => update("duree", v)} keyboardType="number-pad" />

          {arrivee ? (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Arrivée estimée à {arrivee}</Text>
              <Text style={styles.cardText}>{form.duree} min · estimation à confirmer</Text>
            </View>
          ) : null}

          <Pressable style={loginStyles.button} onPress={() => handlePublish(vehicule)} disabled={submitting}>
            <Text style={loginStyles.buttonText}>
              {submitting ? "Publication..." : "Publier le trajet"}
            </Text>
          </Pressable>
        </>
      ) : (
        <>
          <AppHeader title="Ajouter un véhicule" subtitle="Nécessaire avant de proposer un trajet." />

          <Input label="Marque" value={marque} onChangeText={setMarque} />
          <Input label="Modèle" value={modele} onChangeText={setModele} />
          <Input label="Places passagers" value={capacite} onChangeText={setCapacite} keyboardType="number-pad" />

          <Pressable style={loginStyles.button} onPress={handleAddVehicle} disabled={submitting}>
            <Text style={loginStyles.buttonText}>Enregistrer le véhicule</Text>
          </Pressable>
        </>
      )}

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </ScrollView>
  );
}