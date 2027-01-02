import Ionicons from "@react-native-vector-icons/ionicons";
import * as Location from "expo-location";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

import { AppHeader } from "../../src/components/AppHeader";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { onboardingStyles as styles } from "../../src/styles/onboarding.styles";
import { theme } from "../../src/theme";

export default function LocationScreen() {
  // Ouvre la demande du téléphone puis revient au formulaire, quelle que soit la réponse
  async function handleAllow() {
    await Location.requestForegroundPermissionsAsync();
    router.back();
  }

  return (
    <ScrollView style={theme.layout.screen} contentContainerStyle={styles.content}>
      <AppHeader
        title="Partager votre départ"
        subtitle="La géolocalisation est requise pour proposer."
      />

      <View style={styles.circle}>
        <Ionicons name="location" size={64} color={theme.colors.text} />
      </View>

      <Text style={styles.heading}>Autoriser la localisation</Text>
      <Text style={styles.text}>
        Votre position aide à préparer le point de départ. Vous pourrez vérifier l'adresse du
        trajet.
      </Text>

      <Pressable style={loginStyles.button} onPress={handleAllow}>
        <Text style={loginStyles.buttonText}>Autoriser et continuer</Text>
      </Pressable>
      <Pressable
        style={[loginStyles.button, loginStyles.secondaryButton]}
        onPress={() => router.back()}
      >
        <Text style={loginStyles.buttonText}>Plus tard</Text>
      </Pressable>
    </ScrollView>
  );
}