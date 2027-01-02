import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import { validateBooking } from "../../../src/api/bookingsApi";
import { loginStyles } from "../../../src/styles/auth/login.styles";
import { detailStyles as styles } from "../../../src/styles/trips/detail.styles";
import { theme } from "../../../src/theme";

export default function ValidateScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [validee, setValidee] = useState(false);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleValidate() {
    setSubmitting(true);
    setMessage("");
    try {
      await validateBooking(Number(id));
      setValidee(true);
    } catch {
      setMessage("Validation impossible.");
      setSubmitting(false);
    }
  }

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      {validee ? (
        <>
          <Text style={styles.title}>Participation validée</Text>
          <Text style={styles.check}>✓</Text>
          <Text style={styles.question}>Merci de partager vos trajets.</Text>

          <Pressable style={loginStyles.button} onPress={() => router.dismissTo("/leaderboard")}>
            <Text style={loginStyles.buttonText}>Consulter le classement</Text>
          </Pressable>
          <Pressable
            style={[loginStyles.button, loginStyles.secondaryButton]}
            onPress={() => router.dismissTo("/my-trips")}
          >
            <Text style={loginStyles.buttonText}>Mes covoiturages</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={styles.title}>Valider une participation</Text>
          <Text style={styles.question}>Le covoiturage a-t-il eu lieu ?</Text>
          <Text style={styles.label}>
            Une participation validée compte pour le classement.
          </Text>

          <Pressable style={loginStyles.button} onPress={handleValidate} disabled={submitting}>
            <Text style={loginStyles.buttonText}>Confirmer la participation</Text>
          </Pressable>
          <Pressable
            style={[loginStyles.button, loginStyles.secondaryButton]}
            onPress={() => router.back()}
          >
            <Text style={loginStyles.buttonText}>Revenir au trajet</Text>
          </Pressable>
        </>
      )}

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </ScrollView>
  );
}