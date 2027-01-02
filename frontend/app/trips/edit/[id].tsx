import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import { ApiError } from "../../../src/api/apiClient";
import { getTrip, updateTrip } from "../../../src/api/tripsApi";
import { Input } from "../../../src/components/Input";
import { loginStyles } from "../../../src/styles/auth/login.styles";
import { detailStyles as styles } from "../../../src/styles/trips/detail.styles";
import { theme } from "../../../src/theme";
import type { Trajet } from "../../../src/types/trip.types";
import {
  durationMinutes,
  formatTime,
  maskDate,
  maskTime,
  parseDateTime,
  toApiDateTime,
} from "../../../src/utils/dateUtils";
import { geocode } from "../../../src/utils/locationUtils";

export default function EditTripScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [trajet, setTrajet] = useState<Trajet | null>(null);
  const [form, setForm] = useState({ depart: "", arrivee: "", date: "", heure: "", places: "" });
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Remplit le formulaire avec le trajet actuel
  useEffect(() => {
    getTrip(Number(id))
      .then((t) => {
        const [annee, mois, jour] = t.departPrevuLe.split("T")[0].split("-");
        setTrajet(t);
        setForm({
          depart: t.adresseDepart,
          arrivee: t.adresseArrivee,
          date: `${jour}/${mois}/${annee}`,
          heure: formatTime(t.departPrevuLe),
          places: String(t.placesProposees),
        });
      })
      .catch(() => setMessage("Impossible de charger le trajet."));
  }, [id]);

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSave(actuel: Trajet) {
    const depart = parseDateTime(form.date, form.heure);
    const places = Number(form.places);

    if (!form.depart.trim() || !form.arrivee.trim()) {
      return setMessage("Saisissez le départ et l'arrivée.");
    }
    if (!depart || depart <= new Date()) {
      return setMessage("Saisissez une date et une heure à venir.");
    }
    if (!Number.isInteger(places) || places < 1) {
      return setMessage("Saisissez le nombre de places.");
    }

    setSubmitting(true);
    setMessage("");
    try {
      const from = await geocode(form.depart);
      const to = await geocode(form.arrivee);
      // La durée du trajet reste la même
      const duree = durationMinutes(actuel.departPrevuLe, actuel.arriveePrevueLe);

      await updateTrip(actuel.idTrajet, {
        adresseDepart: form.depart.trim(),
        latitudeDepart: from.latitude,
        longitudeDepart: from.longitude,
        adresseArrivee: form.arrivee.trim(),
        latitudeArrivee: to.latitude,
        longitudeArrivee: to.longitude,
        departPrevuLe: toApiDateTime(depart),
        arriveePrevueLe: toApiDateTime(new Date(depart.getTime() + duree * 60000)),
        placesProposees: places,
        idVehicule: actuel.idVehicule,
      });
      router.back();
    } catch (e) {
      setMessage(
        e instanceof Error && !(e instanceof ApiError)
          ? e.message
          : "Modification refusée : vérifiez le nombre de places."
      );
      setSubmitting(false);
    }
  }

  if (!trajet) {
    return <Text style={styles.message}>{message || "Chargement..."}</Text>;
  }

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={styles.title}>Modifier le trajet</Text>
      <Text style={styles.section}>Nouvelles informations</Text>

      <Input label="Départ" value={form.depart} onChangeText={(v) => update("depart", v)} />
      <Input label="Arrivée" value={form.arrivee} onChangeText={(v) => update("arrivee", v)} />
      <Input label="Date (JJ/MM/AAAA)" value={form.date} onChangeText={(v) => update("date", maskDate(v))} keyboardType="number-pad" />
      <Input label="Heure (HH:MM)" value={form.heure} onChangeText={(v) => update("heure", maskTime(v))} keyboardType="number-pad" />
      <Input label="Places" value={form.places} onChangeText={(v) => update("places", v)} keyboardType="number-pad" />

      <Pressable style={loginStyles.button} onPress={() => handleSave(trajet)} disabled={submitting}>
        <Text style={loginStyles.buttonText}>Enregistrer</Text>
      </Pressable>

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </ScrollView>
  );
}