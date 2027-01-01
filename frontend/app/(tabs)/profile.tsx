import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { getServiceSchedules } from "../../src/api/schedulesApi";
import { getMyVehicles } from "../../src/api/vehiclesApi";
import { AppHeader } from "../../src/components/AppHeader";
import { MenuCard } from "../../src/components/MenuCard";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { profileStyles as styles } from "../../src/styles/tabs/profile.styles";
import { theme } from "../../src/theme";

type Planning = Awaited<ReturnType<typeof getServiceSchedules>>;

export default function ProfileScreen() {
  const { salarie, logout } = useAuth();
  const [planning, setPlanning] = useState<Planning | null>(null);
  const [nombre, setNombre] = useState(0);
  const [error, setError] = useState("");

  useFocusEffect(
    useCallback(() => {
      if (!salarie) {
        return;
      }

      setError("");
      Promise.all([getServiceSchedules(salarie.idPoste), getMyVehicles()])
        .then(([horaires, vehicules]) => {
          setPlanning(horaires);
          setNombre(vehicules.length);
        })
        .catch(() => setError("Impossible de charger votre profil."));
    }, [salarie])
  );

  const horaire = planning?.horaires.find((h) => h.id === salarie?.idHoraire);
  const initiales = `${salarie?.prenom[0] ?? ""}${salarie?.nom[0] ?? ""}`.toUpperCase();

  return (
    <ScrollView style={theme.layout.screen} contentContainerStyle={styles.content}>
      <AppHeader title="Mon profil" subtitle="Votre espace personnel." />

      <View style={styles.identity}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initiales}</Text>
        </View>
        <View style={styles.infos}>
          <Text style={styles.name}>
            {salarie?.prenom} {salarie?.nom}
          </Text>
          {planning ? (
            <Text style={styles.job}>
              {planning.poste.nom} · {planning.service.nom}
            </Text>
          ) : null}
        </View>
      </View>

      <MenuCard
        title="Mes informations"
        text="Profil et adresse"
        onPress={() => router.push("/account/information")}
      />
      <MenuCard
        title="Mes véhicules"
        text={`${nombre} véhicule(s) enregistré(s)`}
        onPress={() => router.push("/account/vehicles")}
      />
      <MenuCard
        title="Mes horaires"
        text={
          horaire
            ? `${horaire.libelle} · ${horaire.heureDebut.slice(0, 5)}–${horaire.heureFin.slice(0, 5)}`
            : "Non renseigné"
        }
        onPress={() => router.push("/account/schedule")}
      />

      {error ? <Text style={styles.job}>{error}</Text> : null}

      <Pressable style={[loginStyles.button, loginStyles.secondaryButton]} onPress={logout}>
        <Text style={loginStyles.buttonText}>Se déconnecter</Text>
      </Pressable>
    </ScrollView>
  );
}