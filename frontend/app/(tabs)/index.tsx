import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { getMyBookings } from "../../src/api/bookingsApi";
import { getMyTrips, getTrip } from "../../src/api/tripsApi";
import { AppHeader } from "../../src/components/AppHeader";
import { TripCard } from "../../src/components/TripCard";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { homeStyles as styles } from "../../src/styles/tabs/home.styles";
import { theme } from "../../src/theme";
import type { Trajet } from "../../src/types/trip.types";

// Le prochain trajet à venir, comme conducteur ou comme passager
async function getNextTrip() {
  const [mesTrajets, participations] = await Promise.all([getMyTrips(), getMyBookings()]);
  const reserves = await Promise.all(
    participations
      .filter((p) => p.statut === "RESERVEE")
      .map((p) => getTrip(p.idTrajet))
  );

  const aVenir = [...mesTrajets, ...reserves].filter(
    (t) => new Date(t.departPrevuLe) > new Date()
  );
  // Les dates du backend se trient comme du texte
  aVenir.sort((a, b) => a.departPrevuLe.localeCompare(b.departPrevuLe));

  return aVenir[0] ?? null;
}

export default function HomeScreen() {
  const { salarie } = useAuth();
  const [prochain, setProchain] = useState<Trajet | null>(null);
  const [message, setMessage] = useState("Chargement...");

  // Recharge à chaque retour sur l'onglet
  useFocusEffect(
    useCallback(() => {
      getNextTrip()
        .then((trajet) => {
          setProchain(trajet);
          setMessage(trajet ? "" : "Aucun départ prévu.");
        })
        .catch(() => setMessage("Impossible de charger vos trajets."));
    }, [])
  );

  return (
    <ScrollView style={theme.layout.screen} contentContainerStyle={styles.content}>
      <AppHeader
        title={`Bonjour ${salarie?.prenom ?? ""},`}
        subtitle="Un trajet partagé, une journée qui commence bien."
      />

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>ON Y VA{"\n"}ENSEMBLE ?</Text>
        <Text style={styles.bannerText}>Trouvez votre prochain covoiturage.</Text>
      </View>

      <Pressable style={loginStyles.button} onPress={() => router.push("/search")}>
        <Text style={loginStyles.buttonText}>Rechercher un trajet</Text>
      </Pressable>
      <Pressable
        style={[loginStyles.button, loginStyles.secondaryButton]}
        onPress={() => router.push("/trips/publish")}
      >
        <Text style={loginStyles.buttonText}>Proposer un trajet</Text>
      </Pressable>

      <Text style={styles.section}>Votre prochain départ</Text>

      {message ? <Text style={styles.message}>{message}</Text> : null}

      {prochain ? (
        <TripCard
          trajet={prochain}
          onPress={() =>
            router.push({ pathname: "/trips/[id]", params: { id: prochain.idTrajet } })
          }
        />
      ) : null}
    </ScrollView>
  );
}