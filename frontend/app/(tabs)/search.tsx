import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Switch, Text, View } from "react-native";

import { apiFetch } from "../../src/api/apiClient";
import { getTrips } from "../../src/api/tripsApi";
import { Input } from "../../src/components/Input";
import { TripCard } from "../../src/components/TripCard";
import { useAuth } from "../../src/context/AuthContext";
import { searchStyles as styles } from "../../src/styles/tabs/search.styles";
import { theme } from "../../src/theme";
import type { Horaire } from "../../src/types/schedule.types";
import type { Trajet } from "../../src/types/trip.types";
import { isCompatible } from "../../src/utils/scheduleUtils";

export default function SearchScreen() {
  const { salarie } = useAuth();
  const [trajets, setTrajets] = useState<Trajet[]>([]);
  const [horaire, setHoraire] = useState<Horaire | null>(null);
  const [depart, setDepart] = useState("");
  const [compatibles, setCompatibles] = useState(false);
  const [error, setError] = useState("");

  // Charge les trajets et mon horaire
  useFocusEffect(
    useCallback(() => {
      setError("");
      getTrips()
        .then(setTrajets)
        .catch(() => setError("Impossible de charger les trajets."));

      if (salarie?.idHoraire) {
        apiFetch<Horaire>(`/api/horaires/${salarie.idHoraire}`)
          .then(setHoraire)
          .catch(() => setError("Impossible de charger votre horaire."));
      }
    }, [salarie])
  );

  // Trajets des autres, à venir, correspondant aux filtres
  const resultats = trajets.filter(
    (trajet) =>
      trajet.idConducteur !== salarie?.idSalarie &&
      new Date(trajet.departPrevuLe) > new Date() &&
      trajet.adresseDepart.toLowerCase().includes(depart.trim().toLowerCase()) &&
      (!compatibles || !horaire || isCompatible(trajet, horaire))
  );

  return (
    <FlatList
      style={theme.layout.screen}
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      data={resultats}
      keyExtractor={(trajet) => String(trajet.idTrajet)}
      ListHeaderComponent={
        <>
          <Text style={styles.title}>Trouver un conducteur</Text>
          <Text style={styles.hint}>
            Indiquez d'où vous partez, puis touchez un trajet pour le réserver.
          </Text>

          <Input
            label="D'où partez-vous ?"
            placeholder="Exemple : Arras"
            value={depart}
            onChangeText={setDepart}
          />

          {horaire ? (
            <View style={styles.filter}>
              <Text style={styles.label}>Seulement aux heures de mon travail</Text>
              <Switch value={compatibles} onValueChange={setCompatibles} />
            </View>
          ) : null}
        </>
      }

      renderItem={({ item }) => (
        <TripCard
          trajet={item}
          onPress={() =>
            router.push({ pathname: "/trips/[id]", params: { id: item.idTrajet } })
          }
        />
      )}
      ListEmptyComponent={
        <Text style={styles.message}>{error || "Aucun conducteur trouvé."}</Text>
      }
    />
  );
}