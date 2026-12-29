import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles as styles } from "../../src/styles/auth/login.styles";
import { theme } from "../../src/theme";

export default function ProfileScreen() {
  const { salarie, logout } = useAuth();

  return (
    <View style={theme.layout.content}>
      <Text>{salarie?.prenom} {salarie?.nom}</Text>
      <Text>{salarie?.email}</Text>

      <Pressable style={styles.button} onPress={() => router.push("/trips/my-trips")}>
        <Text style={styles.buttonText}>Mes trajets</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={logout}>
        <Text style={styles.buttonText}>Se déconnecter</Text>
      </Pressable>
    </View>
  );
}