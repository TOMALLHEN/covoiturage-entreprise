import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import { getMyVehicles } from "../../src/api/vehiclesApi";
import { AppHeader } from "../../src/components/AppHeader";
import { MenuCard } from "../../src/components/MenuCard";
import { accountStyles as styles } from "../../src/styles/account/account.styles";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { theme } from "../../src/theme";
import type { Vehicule } from "../../src/types/vehicle.types";

export default function VehiclesScreen() {
  const [vehicules, setVehicules] = useState<Vehicule[]>([]);
  const [message, setMessage] = useState("Chargement...");

  useFocusEffect(
    useCallback(() => {
      getMyVehicles()
        .then((liste) => {
          setVehicules(liste);
          setMessage(liste.length ? "" : "Aucun véhicule enregistré.");
        })
        .catch(() => setMessage("Impossible de charger vos véhicules."));
    }, [])
  );

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <AppHeader title="Mes véhicules" subtitle="Vos véhicules pour les trajets partagés." />

      {vehicules.map((v) => (
        <MenuCard
          key={v.idVehicule}
          title={`${v.marque} ${v.modele}`}
          text={`${v.placesPassagers} places passagers`}
        />
      ))}

      {message ? <Text style={styles.note}>{message}</Text> : null}

      <Pressable style={loginStyles.button} onPress={() => router.push("/account/add-vehicle")}>
        <Text style={loginStyles.buttonText}>Ajouter un véhicule</Text>
      </Pressable>
    </ScrollView>
  );
}