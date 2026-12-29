import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text } from "react-native";
import { getTrips } from "../../src/api/tripsApi";
import { TripCard } from "../../src/components/TripCard";
import { homeStyles as styles } from "../../src/styles/tabs/home.styles";
import { theme } from "../../src/theme";
import type { Trajet } from "../../src/types/trip.types";

export default function HomeScreen() {
  const [trajets, setTrajets] = useState<Trajet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTrips = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTrajets(await getTrips());
    } catch {
      setError("Impossible de charger les trajets.");
    } finally {
      setLoading(false);
    }
  }, []);

  // recharge la liste a chaque retour sur l'onglet
  useFocusEffect(
    useCallback(() => {
      loadTrips();
    }, [loadTrips])
  );

  return (
    <FlatList
      style={theme.layout.screen}
      contentContainerStyle={styles.list}
      data={trajets}
      keyExtractor={(trajet) => String(trajet.idTrajet)}
      renderItem={({ item }) => (
        <TripCard
          trajet={item}
          onPress={() =>
            router.push({ pathname: "/trips/[id]", params: { id: item.idTrajet } })
          }
        />
      )}
      refreshing={loading}
      onRefresh={loadTrips}
      ListEmptyComponent={
        loading ? undefined : <Text style={styles.message}>{error || "Aucun trajet à venir."}</Text>
      }
    />
  );
}