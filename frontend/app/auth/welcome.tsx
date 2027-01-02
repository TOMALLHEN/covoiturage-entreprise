import Ionicons from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

import { AppHeader } from "../../src/components/AppHeader";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { onboardingStyles as styles } from "../../src/styles/onboarding.styles";
import { theme } from "../../src/theme";

export default function WelcomeScreen() {
  return (
    <ScrollView style={theme.layout.screen} contentContainerStyle={styles.content}>
      <AppHeader title="Le trajet se partage." subtitle="Votre quotidien, en bonne compagnie." />

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>ENSEMBLE{"\n"}JUSQU'AU{"\n"}CAMPUS.</Text>
        <View style={styles.heroPlace}>
          <Ionicons name="car-outline" size={24} color={theme.colors.text} />
          <Text style={styles.heroPlaceText}>CESI ARRAS</Text>
        </View>
      </View>

      <Text style={styles.text}>
        Proposez un trajet ou trouvez une place pour rejoindre votre lieu de travail.
      </Text>

      <Pressable style={loginStyles.button} onPress={() => router.push("/auth/login")}>
        <Text style={loginStyles.buttonText}>Se connecter</Text>
      </Pressable>
      <Pressable
        style={[loginStyles.button, loginStyles.secondaryButton]}
        onPress={() => router.push("/auth/register")}
      >
        <Text style={loginStyles.buttonText}>Créer mon compte</Text>
      </Pressable>
    </ScrollView>
  );
}