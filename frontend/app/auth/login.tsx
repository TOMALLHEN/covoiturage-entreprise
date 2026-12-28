import { Link } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { ApiError } from "../../src/api/apiClient";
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
      <ScrollView contentContainerStyle={theme.layout.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Covoiturage</Text>
          <Text style={styles.subtitle}>Vos trajets entre collègues</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.heading}>Connexion</Text>

          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
          />

          <Text style={styles.label}>Mot de passe</Text>
          <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />

          {error ? <Text style={{ color: theme.colors.error }}>{error}</Text> : null}

          <Pressable style={styles.button} onPress={handleLogin} disabled={submitting}>
            <Text style={styles.buttonText}>{submitting ? "Connexion..." : "Se connecter"}</Text>
          </Pressable>
        </View>

        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Pas encore de compte ?</Text>
          <Link href="/auth/register" style={styles.registerLink}>
            Créer un compte
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}