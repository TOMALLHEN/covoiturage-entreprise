import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { getServiceSchedules } from "../../src/api/schedulesApi";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { profileStyles as styles } from "../../src/styles/tabs/profile.styles";
import { theme } from "../../src/theme";
import type { Horaire } from "../../src/types/schedule.types";

type Planning = Awaited<ReturnType<typeof getServiceSchedules>>;

// Exemple : "09:00 - 17:00"
const formatRange = (h: Horaire) =>
  `${h.heureDebut.slice(0, 5)} - ${h.heureFin.slice(0, 5)}`;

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

  // Sépare mon horaire de ceux des autres équipes
  const monHoraire = planning?.horaires.find((h) => h.id === salarie?.idHoraire);
  const autres = planning?.horaires.filter((h) => h.id !== salarie?.idHoraire) ?? [];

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

      {/* Travail et horaires */}
      {planning ? (
        <View style={styles.card}>
          <Text style={styles.title}>Mon travail</Text>
          <Text style={styles.text}>
            {planning.poste.nom} · {planning.service.nom}
          </Text>

          <Text style={styles.section}>Mon horaire</Text>
          <Text style={styles.mine}>
            {monHoraire ? formatRange(monHoraire) : "Non renseigné"}
          </Text>

          {autres.length > 0 ? (
            <>
              <Text style={styles.section}>Autres équipes du service</Text>
              {autres.map((h) => (
                <Text key={h.id} style={styles.text}>
                  {h.libelle} : {formatRange(h)}
                </Text>
              ))}
            </>
          ) : null}
          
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