import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { getServiceSchedules } from "../../src/api/schedulesApi";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { profileStyles as styles } from "../../src/styles/tabs/profile.styles";
import { theme } from "../../src/theme";

type Planning = Awaited<ReturnType<typeof getServiceSchedules>>;

// "09:00:00" devient "09:00"
const formatHour = (value: string) => value.slice(0, 5);

export default function ProfileScreen() {
  const { salarie, logout } = useAuth();
  const [planning, setPlanning] = useState<Planning | null>(null);
  const [error, setError] = useState("");

  useFocusEffect(
    useCallback(() => {
      if (!salarie) {
        return;
      }

      setError("");
      getServiceSchedules(salarie.idPoste)
        .then(setPlanning)
        .catch(() => setError("Impossible de charger les horaires."));
    }, [salarie])
  );

  return (
    <ScrollView style={theme.layout.screen} contentContainerStyle={styles.content}>
      {/* Identité */}
      <View style={styles.card}>
        <Text style={styles.title}>
          {salarie?.prenom} {salarie?.nom}
        </Text>
        <Text style={styles.text}>{salarie?.email}</Text>
        <Text style={styles.text}>{salarie?.adresseDomicile}</Text>
      </View>

      {/* Horaires du service */}
      {planning ? (
        <View style={styles.card}>
          <Text style={styles.title}>Service {planning.service.nom}</Text>
          <Text style={styles.text}>Poste : {planning.poste.nom}</Text>

          {planning.horaires.length === 0 ? (
            <Text style={styles.text}>Aucun horaire renseigné.</Text>
          ) : null}

          {planning.horaires.map((horaire) => (
            <Text
              key={horaire.id}
              style={[styles.text, horaire.id === salarie?.idHoraire && styles.mine]}
            >
              {horaire.libelle} : {formatHour(horaire.heureDebut)} - {formatHour(horaire.heureFin)}
              {horaire.id === salarie?.idHoraire ? " (le vôtre)" : ""}
            </Text>
          ))}
        </View>
      ) : null}

      {error ? <Text style={styles.text}>{error}</Text> : null}

      <Pressable style={loginStyles.button} onPress={() => router.push("/trips/my-trips")}>
        <Text style={loginStyles.buttonText}>Mes trajets</Text>
      </Pressable>

      <Pressable style={loginStyles.button} onPress={logout}>
        <Text style={loginStyles.buttonText}>Se déconnecter</Text>
      </Pressable>
    </ScrollView>
  );
}