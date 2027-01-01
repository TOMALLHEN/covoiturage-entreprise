import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, View } from "react-native";

import { getLeaderboard } from "../../src/api/leaderboardApi";
import { AppHeader } from "../../src/components/AppHeader";
import { useAuth } from "../../src/context/AuthContext";
import { leaderboardStyles as styles } from "../../src/styles/tabs/leaderboard.styles";
import { theme } from "../../src/theme";
import type { Classement } from "../../src/types/leaderboard.types";

export default function LeaderboardScreen() {
  const { salarie } = useAuth();
  const [classement, setClassement] = useState<Classement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setClassement(await getLeaderboard());
    } catch {
      setError("Impossible de charger le classement.");
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const total = classement.reduce((somme, item) => somme + item.nombreCovoiturages, 0);

  return (
    <FlatList
      style={theme.layout.screen}
      contentContainerStyle={styles.list}
      data={classement}
      keyExtractor={(item) => String(item.idSalarie)}
      ListHeaderComponent={
        <AppHeader
          title="Le classement"
          subtitle={`${total} covoiturage(s) validé(s) · Chaque covoiturage compte.`}
        />
      }
      renderItem={({ item, index }) => {
        const premier = index === 0;
        const rang = String(index + 1).padStart(2, "0");
        const vous = item.idSalarie === salarie?.idSalarie ? " · Vous" : "";

        return (
          <View style={[styles.card, premier && styles.first]}>
            <Text style={premier ? styles.firstRank : styles.rank}>{rang}</Text>
            <View style={styles.infos}>
              <Text style={premier ? styles.firstName : styles.name}>
                {item.prenom} {item.nom}
                {vous}
              </Text>
              <Text style={premier ? styles.firstPoints : styles.points}>
                {item.nombreCovoiturages} covoiturage(s) validé(s)
              </Text>
            </View>
          </View>
        );
      }}
      refreshing={loading}
      onRefresh={load}
      ListEmptyComponent={
        loading ? undefined : <Text style={styles.message}>{error || "Aucun classement."}</Text>
      }
    />
  );
}