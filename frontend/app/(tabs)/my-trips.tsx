import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";

import {
  cancelBooking,
  getMyBookings,
  getTripBookings,
  validateBooking,
} from "../../src/api/bookingsApi";
import { cancelTrip, getMyTrips, getTrip } from "../../src/api/tripsApi";
import { AppHeader } from "../../src/components/AppHeader";
import { TripCard } from "../../src/components/TripCard";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { myTripsStyles as styles } from "../../src/styles/tabs/my-trips.styles";
import { theme } from "../../src/theme";
import type { Participation } from "../../src/types/booking.types";
import type { Trajet } from "../../src/types/trip.types";

// Une réservation et le trajet qui lui correspond
type Reservation = {
  participation: Participation;
  trajet: Trajet;
};

// Un trajet que je conduis et ses réservations actives
type Propose = {
  trajet: Trajet;
  passagers: Participation[];
};

// Ouvre l'écran de détail d'un trajet
function openTrip(id: number) {
  router.push({ pathname: "/trips/[id]", params: { id } });
}

// Demande une confirmation avant une annulation
function confirm(question: string, action: () => void) {
  Alert.alert(question, undefined, [
    { text: "Non", style: "cancel" },
    { text: "Oui, annuler", style: "destructive", onPress: action },
  ]);
}

export default function MyTripsScreen() {
  // ----- Données affichées -----
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [proposes, setProposes] = useState<Propose[]>([]);
  const [message, setMessage] = useState("Chargement...");

  // ----- Chargement -----
  const load = useCallback(async () => {
    try {
      const [mesTrajets, participations] = await Promise.all([
        getMyTrips(),
        getMyBookings(),
      ]);

      // Une réservation ne contient que l'id du trajet : on va le chercher
      const mesReservations = await Promise.all(
        participations
          .filter((p) => p.statut !== "ANNULEE")
          .map(async (participation) => ({
            participation,
            trajet: await getTrip(participation.idTrajet),
          }))
      );

      const mesPropositions = await Promise.all(
        mesTrajets
          .filter((t) => t.statut !== "ANNULE")
          .map(async (trajet) => ({
            trajet,
            passagers: (await getTripBookings(trajet.idTrajet)).filter(
              (p) => p.statut !== "ANNULEE"
            ),
          }))
      );

      setReservations(mesReservations);
      setProposes(mesPropositions);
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

  // Envoie une action au serveur puis recharge la liste
  async function run(action: () => Promise<unknown>, erreur: string) {
    try {
      await action();
      await load();
    } catch {
      setMessage(erreur);
    }
  }

  // ----- Affichage -----
  return (
    <ScrollView style={theme.layout.screen} contentContainerStyle={styles.content}>
      <AppHeader
        title="Mes covoiturages"
        subtitle="Réservations et trajets proposés au même endroit."
      />

      {message ? <Text style={styles.message}>{message}</Text> : null}

      {/* Trajets où je suis passager */}
      <Text style={styles.section}>Mes réservations</Text>
      {reservations.length === 0 ? (
        <Text style={styles.info}>Aucune réservation.</Text>
      ) : null}

      {reservations.map(({ participation, trajet }) => (
        <View key={participation.idParticipation}>
          <TripCard trajet={trajet} onPress={() => openTrip(trajet.idTrajet)} />

          {participation.statut === "RESERVEE" ? (
            <Pressable
              onPress={() =>
                confirm("Annuler cette réservation ?", () =>
                  run(
                    () => cancelBooking(participation.idParticipation),
                    "Annulation impossible."
                  )
                )
              }
            >
              <Text style={styles.cancel}>Annuler ma réservation</Text>
            </Pressable>
          ) : (
            <Text style={styles.done}>Trajet validé</Text>
          )}
        </View>
      ))}

      {/* Trajets où je suis conducteur */}
      <Text style={styles.section}>Mes trajets proposés</Text>
      {proposes.length === 0 ? (
        <Text style={styles.info}>Aucun trajet proposé.</Text>
      ) : null}

      {proposes.map(({ trajet, passagers }) => {
        const aValider = passagers.filter((p) => p.statut === "RESERVEE");
        const parti = new Date(trajet.departPrevuLe) <= new Date();

        return (
          <View key={trajet.idTrajet}>
            <TripCard trajet={trajet} onPress={() => openTrip(trajet.idTrajet)} />
            <Text style={styles.info}>{passagers.length} passager(s)</Text>

            {parti && aValider.length > 0 ? (
              <Pressable
                style={[loginStyles.button, loginStyles.secondaryButton]}
                onPress={() =>
                  run(
                    () =>
                      Promise.all(aValider.map((p) => validateBooking(p.idParticipation))),
                    "Validation impossible."
                  )
                }
              >
                <Text style={loginStyles.buttonText}>Valider le trajet effectué</Text>
              </Pressable>
            ) : null}

            {!parti ? (
              <Pressable
                onPress={() =>
                  confirm("Annuler ce trajet ?", () =>
                    run(() => cancelTrip(trajet.idTrajet), "Annulation impossible.")
                  )
                }
              >
                <Text style={styles.cancel}>Annuler mon trajet</Text>
              </Pressable>
            ) : null}
          </View>
        );
      })}
    </ScrollView>
  );
}