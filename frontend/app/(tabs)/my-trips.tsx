import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { cancelBooking, getMyBookings } from "../../src/api/bookingsApi";
import { getMyTrips, getTrip } from "../../src/api/tripsApi";
import { TripCard } from "../../src/components/TripCard";
import { detailStyles as styles } from "../../src/styles/trips/detail.styles";
import { theme } from "../../src/theme";
import type { Participation } from "../../src/types/booking.types";
import type { Trajet } from "../../src/types/trip.types";

// Une réservation et le trajet qui lui correspond
type Reservation = {
  participation: Participation;
  trajet: Trajet;
};

// Ouvre l'écran de détail d'un trajet
function openTrip(id: number) {
  router.push({ pathname: "/trips/[id]", params: { id } });
}

export default function MyTripsScreen() {
  // ----- Données affichées -----
  const [trajets, setTrajets] = useState<Trajet[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [message, setMessage] = useState("Chargement...");

  // ----- Chargement -----
  const load = useCallback(async () => {
    try {
      const [mesTrajets, participations] = await Promise.all([
        getMyTrips(),
        getMyBookings(),
      ]);

      // On ignore les réservations annulées
      const actives = participations.filter((p) => p.statut !== "ANNULEE");

      // Une réservation ne contient que l'id du trajet : on va le chercher
      const details = await Promise.all(
        actives.map(async (participation) => ({
          participation,
          trajet: await getTrip(participation.idTrajet),
        }))
      );

      setTrajets(mesTrajets);
      setReservations(details);
      setMessage("");
    } catch {
      setMessage("Impossible de charger vos trajets.");
    }
  }, []);

  // Recharge à chaque fois que l'écran s'affiche
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  // ----- Annulation -----
  async function handleCancel(id: number) {
    try {
      await cancelBooking(id);
      await load();
    } catch {
      setMessage("Annulation impossible.");
    }
  }

  // ----- Affichage -----
  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      {message ? <Text style={styles.message}>{message}</Text> : null}

      {/* Trajets où je suis conducteur */}
      <Text style={styles.value}>Je conduis</Text>

      {trajets.length === 0 ? (
        <Text style={styles.label}>Aucun trajet publié.</Text>
      ) : null}

      {trajets.map((trajet) => (
        <TripCard
          key={trajet.idTrajet}
          trajet={trajet}
          onPress={() => openTrip(trajet.idTrajet)}
        />
      ))}

      {/* Trajets où je suis passager */}
      <Text style={styles.value}>Mes réservations</Text>

      {reservations.length === 0 ? (
        <Text style={styles.label}>Aucune réservation.</Text>
      ) : null}

      {reservations.map(({ participation, trajet }) => (
        <View key={participation.idParticipation}>
          <TripCard trajet={trajet} onPress={() => openTrip(trajet.idTrajet)} />

          {participation.statut === "RESERVEE" ? (
            <Pressable onPress={() => handleCancel(participation.idParticipation)}>
              <Text style={[styles.label, { color: theme.colors.error }]}>
                Annuler ma réservation
              </Text>
            </Pressable>
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}