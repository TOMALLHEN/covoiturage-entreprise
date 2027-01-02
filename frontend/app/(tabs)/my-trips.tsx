import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";

import { cancelBooking, getMyBookings } from "../../src/api/bookingsApi";
import { getMyTrips, getTrip } from "../../src/api/tripsApi";
import { AppHeader } from "../../src/components/AppHeader";
import { Chip } from "../../src/components/Chip";
import { TripCard } from "../../src/components/TripCard";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { myTripsStyles as styles } from "../../src/styles/tabs/my-trips.styles";
import { theme } from "../../src/theme";
import type { Participation } from "../../src/types/booking.types";
import type { Trajet } from "../../src/types/trip.types";

// Un trajet de la liste, avec ma réservation si je suis passager
type Ligne = {
  trajet: Trajet;
  participation?: Participation;
};

// Le texte affiché sous la carte
function statut({ trajet, participation }: Ligne) {
  if (trajet.statut === "ANNULE" || participation?.statut === "ANNULEE") {
    return "Annulé";
  }
  if (participation?.statut === "VALIDEE") {
    return "Trajet validé";
  }
  return "";
}

// À venir : ni parti, ni annulé
function aVenir(ligne: Ligne) {
  return statut(ligne) !== "Annulé" && new Date(ligne.trajet.departPrevuLe) > new Date();
}

export default function MyTripsScreen() {
  const [reservations, setReservations] = useState<Ligne[]>([]);
  const [proposes, setProposes] = useState<Ligne[]>([]);
  // null = aucun filtre coché
  const [role, setRole] = useState<"passager" | "conducteur" | null>(null);
  const [periode, setPeriode] = useState<"avenir" | "historique" | null>(null);
  const [message, setMessage] = useState("Chargement...");

  const load = useCallback(async () => {
    try {
      const [mesTrajets, participations] = await Promise.all([getMyTrips(), getMyBookings()]);

      // Une réservation ne contient que l'id du trajet : on va le chercher
      const mesReservations = await Promise.all(
        participations.map(async (participation) => ({
          participation,
          trajet: await getTrip(participation.idTrajet),
        }))
      );

      setReservations(mesReservations);
      setProposes(mesTrajets.map((trajet) => ({ trajet })));
      setMessage("");
    } catch {
      setMessage("Impossible de charger vos trajets.");
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  // Demande une confirmation puis annule ma réservation
  function annuler(idParticipation: number) {
    Alert.alert("Annuler cette réservation ?", undefined, [
      { text: "Non", style: "cancel" },
      {
        text: "Oui, annuler",
        style: "destructive",
        onPress: () =>
          cancelBooking(idParticipation)
            .then(load)
            .catch(() => setMessage("Annulation impossible.")),
      },
    ]);
  }

  // Sans filtre coché, on affiche tout, dans l'ordre des départs
  const lignes = [...reservations, ...proposes]
    .filter((ligne) => !role || (role === "passager") === !!ligne.participation)
    .filter((ligne) => !periode || (periode === "avenir") === aVenir(ligne))
    .sort((a, b) => a.trajet.departPrevuLe.localeCompare(b.trajet.departPrevuLe));

  return (
    <ScrollView style={theme.layout.screen} contentContainerStyle={styles.content}>
      <AppHeader title="Mes covoiturages" subtitle="Vos trajets à venir et votre historique." />

      <View style={styles.chips}>
        <Chip
          label="Mes réservations"
          active={role === "passager"}
          onPress={() => setRole(role === "passager" ? null : "passager")}
        />
        <Chip
          label="Trajets proposés"
          active={role === "conducteur"}
          onPress={() => setRole(role === "conducteur" ? null : "conducteur")}
        />
      </View>
      <View style={styles.chips}>
        <Chip
          label="À venir"
          active={periode === "avenir"}
          onPress={() => setPeriode(periode === "avenir" ? null : "avenir")}
        />
        <Chip
          label="Historique"
          active={periode === "historique"}
          onPress={() => setPeriode(periode === "historique" ? null : "historique")}
        />
      </View>

      {message ? <Text style={styles.info}>{message}</Text> : null}
      {!message && lignes.length === 0 ? <Text style={styles.info}>Aucun trajet.</Text> : null}

      {lignes.map((ligne) => {
        const { trajet, participation } = ligne;

        return (
          <View key={participation ? `r${participation.idParticipation}` : `p${trajet.idTrajet}`}>
            <TripCard
              trajet={trajet}
              onPress={() =>
                router.push({
                  pathname: participation ? "/trips/[id]" : "/trips/mine/[id]",
                  params: { id: trajet.idTrajet },
                })
              }
            />
            <Text style={styles.info}>
              {participation ? "Ma réservation" : "Mon trajet proposé"}
              {statut(ligne) ? ` · ${statut(ligne)}` : ""}
            </Text>

            {participation?.statut === "RESERVEE" && aVenir(ligne) ? (
              <Pressable onPress={() => annuler(participation.idParticipation)}>
                <Text style={styles.cancel}>Annuler ma réservation</Text>
              </Pressable>
            ) : null}
          </View>
        );
      })}

      {role !== "passager" ? (
        <Pressable style={loginStyles.button} onPress={() => router.push("/trips/publish")}>
          <Text style={loginStyles.buttonText}>Proposer un autre trajet</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}