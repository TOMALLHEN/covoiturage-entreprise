import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import { cancelTrip } from "../../../src/api/tripsApi";
import { loginStyles } from "../../../src/styles/auth/login.styles";
import { detailStyles as styles } from "../../../src/styles/trips/detail.styles";
import { theme } from "../../../src/theme";

export default function CancelTripScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleCancel() {
    setSubmitting(true);
    setMessage("");
    try {
      await cancelTrip(Number(id));
      router.dismissTo("/my-trips");
    } catch {
      setMessage("Annulation impossible.");
      setSubmitting(false);
    }
  }

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.title}>Annuler ce trajet ?</Text>
      <Text style={styles.question}>Confirmer l'annulation</Text>
      <Text style={styles.label}>
        Les réservations seront annulées. Le trajet restera visible dans l'historique.
      </Text>

      <Pressable style={loginStyles.button} onPress={handleCancel} disabled={submitting}>
        <Text style={loginStyles.buttonText}>Confirmer l'annulation</Text>
      </Pressable>
      <Pressable
        style={[loginStyles.button, loginStyles.secondaryButton]}
        onPress={() => router.back()}
      >
        <Text style={loginStyles.buttonText}>Conserver le trajet</Text>
      </Pressable>

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </ScrollView>
  );
}