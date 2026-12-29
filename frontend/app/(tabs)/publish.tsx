import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";
import { ApiError } from "../../src/api/apiClient";
import { createTrip } from "../../src/api/tripsApi";
import { createVehicle, getMyVehicles } from "../../src/api/vehiclesApi";
import { Input } from "../../src/components/Input";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { publishStyles as styles } from "../../src/styles/tabs/publish.styles";
import { theme } from "../../src/theme";
import type { Vehicule } from "../../src/types/vehicle.types";
import { parseDateTime, toApiDateTime } from "../../src/utils/dateUtils";
import { geocode } from "../../src/utils/locationUtils";

const EMPTY_FORM = {
  depart: "",
  arrivee: "",
  date: "",
  heure: "",
  duree: "",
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

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      {vehicule ? (
        <>
          <Text style={styles.title}>
            Véhicule : {vehicule.marque} {vehicule.modele}
          </Text>
          <Input label="Adresse de départ" value={form.depart} onChangeText={(v) => update("depart", v)} />
          <Input label="Adresse d'arrivée" value={form.arrivee} onChangeText={(v) => update("arrivee", v)} />
          <Input label="Date (JJ/MM/AAAA)" value={form.date} onChangeText={(v) => update("date", v)} />
          <Input label="Heure (HH:MM)" value={form.heure} onChangeText={(v) => update("heure", v)} />
          <Input label="Durée en minutes" value={form.duree} onChangeText={(v) => update("duree", v)} keyboardType="number-pad" />
          <Input label="Places proposées" value={form.places} onChangeText={(v) => update("places", v)} keyboardType="number-pad" />

          <Pressable style={loginStyles.button} onPress={() => handlePublish(vehicule)} disabled={submitting}>
            <Text style={loginStyles.buttonText}>
              {submitting ? "Publication..." : "Publier le trajet"}
            </Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={styles.title}>Ajoutez d'abord votre véhicule</Text>
          <Input label="Marque" value={marque} onChangeText={setMarque} />
          <Input label="Modèle" value={modele} onChangeText={setModele} />
          <Input label="Places passagers" value={capacite} onChangeText={setCapacite} keyboardType="number-pad" />

          <Pressable style={loginStyles.button} onPress={handleAddVehicle} disabled={submitting}>
            <Text style={loginStyles.buttonText}>Ajouter le véhicule</Text>
          </Pressable>
        </>
      )}

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </ScrollView>
  );
}