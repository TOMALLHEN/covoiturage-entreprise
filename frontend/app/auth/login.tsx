import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text } from "react-native";
import { ApiError } from "../../src/api/apiClient";
import { AppHeader } from "../../src/components/AppHeader";
import { Input } from "../../src/components/Input";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles as styles } from "../../src/styles/auth/login.styles";
import { theme } from "../../src/theme";

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !password) {
      setError("Saisissez votre e-mail et votre mot de passe.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await login(email.trim(), password);
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 401
          ? "E-mail ou mot de passe incorrect."
          : "Connexion au serveur impossible."
      );
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={theme.layout.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: theme.spacing.md }]}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled" >
          
       <AppHeader title="Heureux de vous revoir." subtitle="Connectez-vous à votre espace." />

        <Input
          label="Adresse e-mail"
          placeholder="prenom.nom@exemple.fr"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
        />
        <Input label="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable style={styles.button} onPress={handleLogin} disabled={submitting}>
          <Text style={styles.buttonText}>
            {submitting ? "Connexion..." : "Se connecter"}
          </Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.secondaryButton]}
          onPress={() => router.push("/auth/register")}
        >
          <Text style={styles.buttonText}>Créer un compte</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}