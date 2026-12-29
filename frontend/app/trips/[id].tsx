import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";
import { ApiError } from "../../src/api/apiClient";
import { bookTrip } from "../../src/api/bookingsApi";
import { getTrip } from "../../src/api/tripsApi";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { detailStyles as styles } from "../../src/styles/trips/detail.styles";
import { theme } from "../../src/theme";
import type { Trajet } from "../../src/types/trip.types";
import { formatDateTime } from "../../src/utils/dateUtils";

export default function TripScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { salarie } = useAuth();
  const [trajet, setTrajet] = useState<Trajet | null>(null);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getTrip(Number(id))
      .then(setTrajet)
      .catch(() => setMessage("Impossible de charger le trajet."));
  }, [id]);

  async function handleBooking(idTrajet: number) {
    setSubmitting(true);
    setMessage("");
    try {
      await bookTrip(idTrajet);
      setMessage("Votre place est réservée.");
    } catch (e) {
      setMessage(
        e instanceof ApiError && e.status === 409
          ? "Réservation impossible : trajet complet, fermé ou déjà réservé."
          : "La réservation a échoué."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (!trajet) {
    return <Text style={styles.message}>{message || "Chargement..."}</Text>;
  }

  const isDriver = trajet.idConducteur === salarie?.idSalarie;

  return (
    <ScrollView
     style={theme.layout.screen} 
     contentContainerStyle={styles.content}
     contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.label}>Départ</Text>
      <Text style={styles.value}>{trajet.adresseDepart}</Text>
      <Text style={styles.value}>{formatDateTime(trajet.departPrevuLe)}</Text>

      <Text style={styles.label}>Arrivée</Text>
      <Text style={styles.value}>{trajet.adresseArrivee}</Text>
      <Text style={styles.value}>{formatDateTime(trajet.arriveePrevueLe)}</Text>

      <Text style={styles.label}>Places proposées</Text>
      <Text style={styles.value}>{trajet.placesProposees}</Text>

      {isDriver ? (
        <Text style={styles.message}>Vous conduisez ce trajet.</Text>
      ) : (
        <Pressable
          style={loginStyles.button}
          onPress={() => handleBooking(trajet.idTrajet)}
          disabled={submitting}
        >
          <Text style={loginStyles.buttonText}>
            {submitting ? "Réservation..." : "Réserver une place"}
          </Text>
        </Pressable>
      )}

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </ScrollView>
  );
}