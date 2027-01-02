import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import { getTripBookings } from "../../../src/api/bookingsApi";
import { getTrip } from "../../../src/api/tripsApi";
import { MenuCard } from "../../../src/components/MenuCard";
import { loginStyles } from "../../../src/styles/auth/login.styles";
import { detailStyles as styles } from "../../../src/styles/trips/detail.styles";
import { theme } from "../../../src/theme";
import type { Participation } from "../../../src/types/booking.types";
import type { Trajet } from "../../../src/types/trip.types";
import { formatDay, formatTime } from "../../../src/utils/dateUtils";

export default function MyTripScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [trajet, setTrajet] = useState<Trajet | null>(null);
  const [passagers, setPassagers] = useState<Participation[]>([]);
  const [message, setMessage] = useState("");

  // Recharge au retour d'une validation ou d'une modification
  useFocusEffect(
    useCallback(() => {
      Promise.all([getTrip(Number(id)), getTripBookings(Number(id))])
        .then(([resultat, participations]) => {
          setTrajet(resultat);
          setPassagers(participations.filter((p) => p.statut !== "ANNULEE"));
        })
        .catch(() => setMessage("Impossible de charger le trajet."));
    }, [id])
  );

  if (!trajet) {
    return <Text style={styles.message}>{message || "Chargement..."}</Text>;
  }

  const annule = trajet.statut === "ANNULE";
  const parti = new Date(trajet.departPrevuLe) <= new Date();

  // Texte d'un passager selon l'état de sa réservation
  function etat(p: Participation) {
    if (p.statut === "VALIDEE") {
      return "Participation validée";
    }
    return parti ? "Toucher pour valider" : "Réservation confirmée";
  }

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.title}>Mon trajet proposé</Text>
      <Text style={styles.label}>
        Départ {formatDay(trajet.departPrevuLe)} · {formatTime(trajet.departPrevuLe)} →{" "}
        {formatTime(trajet.arriveePrevueLe)}
        {annule ? " · Annulé" : ""}
      </Text>
      <Text style={styles.label}>
        {trajet.adresseDepart} → {trajet.adresseArrivee}
      </Text>

      <Text style={styles.section}>
        Passagers · {passagers.length} / {trajet.placesProposees}
      </Text>
      {passagers.map((p, index) => (
        <MenuCard
          key={p.idParticipation}
          title={`Passager ${index + 1}`}
          text={etat(p)}
          onPress={
            parti && p.statut === "RESERVEE"
              ? () =>
                  router.push({
                    pathname: "/trips/validate/[id]",
                    params: { id: p.idParticipation },
                  })
              : undefined
          }
        />
      ))}

      {!annule && !parti ? (
        <Pressable
          style={[loginStyles.button, loginStyles.secondaryButton]}
          onPress={() =>
            router.push({ pathname: "/trips/edit/[id]", params: { id: trajet.idTrajet } })
          }
        >
          <Text style={loginStyles.buttonText}>Modifier le trajet</Text>
        </Pressable>
      ) : null}

      {!annule && (!parti || passagers.length === 0) ? (
        <Pressable
          style={[loginStyles.button, loginStyles.secondaryButton]}
          onPress={() =>
            router.push({ pathname: "/trips/cancel/[id]", params: { id: trajet.idTrajet } })
          }
        >
          <Text style={loginStyles.buttonText}>Annuler le trajet</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}