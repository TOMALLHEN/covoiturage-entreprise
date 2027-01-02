import Ionicons from "@react-native-vector-icons/ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { getTrip } from "../../../src/api/tripsApi";
import { AppHeader } from "../../../src/components/AppHeader";
import { TripCard } from "../../../src/components/TripCard";
import { loginStyles } from "../../../src/styles/auth/login.styles";
import { onboardingStyles as styles } from "../../../src/styles/onboarding.styles";
import { theme } from "../../../src/theme";
import type { Trajet } from "../../../src/types/trip.types";

export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [trajet, setTrajet] = useState<Trajet | null>(null);

  useEffect(() => {
    getTrip(Number(id))
      .then(setTrajet)
      .catch(() => setTrajet(null));
  }, [id]);

  return (
    <ScrollView style={theme.layout.screen} contentContainerStyle={styles.content}>
      <AppHeader
        title="Votre place est réservée."
        subtitle="Retrouvez les détails dans Mes trajets."
      />

      <View style={styles.circle}>
        <Ionicons name="checkmark" size={64} color={theme.colors.text} />
      </View>

      {trajet ? <TripCard trajet={trajet} onPress={() => {}} /> : null}

      <Text style={[styles.heading, styles.success]}>Réservation enregistrée</Text>
      <Text style={styles.text}>
        Le trajet apparaît dans vos réservations. La validation se fera après le covoiturage.
      </Text>

      <Pressable style={loginStyles.button} onPress={() => router.dismissTo("/my-trips")}>
        <Text style={loginStyles.buttonText}>Voir mes réservations</Text>
      </Pressable>
    </ScrollView>
  );
}