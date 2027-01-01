import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, View } from "react-native";

import { apiFetch } from "../../src/api/apiClient";
import { getTrips } from "../../src/api/tripsApi";
import { AppHeader } from "../../src/components/AppHeader";
import { Chip } from "../../src/components/Chip";
import { Input } from "../../src/components/Input";
import { TripCard } from "../../src/components/TripCard";
import { useAuth } from "../../src/context/AuthContext";
import { searchStyles as styles } from "../../src/styles/tabs/search.styles";
import { theme } from "../../src/theme";
import type { Horaire } from "../../src/types/schedule.types";
import type { Trajet } from "../../src/types/trip.types";
import { formatDay } from "../../src/utils/dateUtils";
import { isCompatible } from "../../src/utils/scheduleUtils";

export default function SearchScreen() {
  const { salarie } = useAuth();
  const [trajets, setTrajets] = useState<Trajet[]>([]);
  const [horaire, setHoraire] = useState<Horaire | null>(null);
  const [depart, setDepart] = useState("");
  const [arrivee, setArrivee] = useState("");
  const [demain, setDemain] = useState(false);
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
      trajet.adresseArrivee.toLowerCase().includes(arrivee.trim().toLowerCase()) &&
      (!demain || formatDay(trajet.departPrevuLe) === "demain") &&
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
          <AppHeader title="Trouver un trajet" subtitle="Choisissez votre départ et votre arrivée." />

          <View style={styles.row}>
            <View style={styles.half}>
              <Input label="Départ" placeholder="Arras" value={depart} onChangeText={setDepart} />
            </View>
            <View style={styles.half}>
              <Input label="Arrivée" placeholder="CESI" value={arrivee} onChangeText={setArrivee} />
            </View>
          </View>

          <View style={styles.chips}>
            <Chip label="Demain" active={demain} onPress={() => setDemain(!demain)} />
            {horaire ? (
              <Chip
                label="Mon horaire"
                active={compatibles}
                onPress={() => setCompatibles(!compatibles)}
              />
            ) : null}
            <Chip label="+ Proposer" onPress={() => router.push("/trips/publish")} />
          </View>

          <Text style={styles.count}>{resultats.length} trajet(s) correspondent</Text>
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
        <Text style={styles.message}>{error || "Aucun trajet trouvé."}</Text>
      }
    />
  );
}