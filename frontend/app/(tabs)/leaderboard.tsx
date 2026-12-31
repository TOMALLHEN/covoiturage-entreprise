import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, View } from "react-native";

import { getLeaderboard } from "../../src/api/leaderboardApi";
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

  return (
    <FlatList
      style={theme.layout.screen}
      contentContainerStyle={styles.list}
      data={classement}
      keyExtractor={(item) => String(item.idSalarie)}
      renderItem={({ item, index }) => (
        <View style={styles.row}>
          <Text style={styles.name}>
            {index + 1}. {item.prenom} {item.nom}
            {item.idSalarie === salarie?.idSalarie ? " (vous)" : ""}
          </Text>
          <Text style={styles.points}>{item.nombreCovoiturages} pts</Text>
        </View>
      )}
      refreshing={loading}
      onRefresh={load}
      ListEmptyComponent={
        loading ? undefined : <Text style={styles.message}>{error || "Aucun classement."}</Text>
      }
    />
  );
}