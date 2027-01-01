import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import { getServiceSchedules } from "../../src/api/schedulesApi";
import { AppHeader } from "../../src/components/AppHeader";
import { MenuCard } from "../../src/components/MenuCard";
import { useAuth } from "../../src/context/AuthContext";
import { accountStyles as styles } from "../../src/styles/account/account.styles";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { theme } from "../../src/theme";

type Planning = Awaited<ReturnType<typeof getServiceSchedules>>;

export default function ScheduleScreen() {
  const { salarie } = useAuth();
  const [planning, setPlanning] = useState<Planning | null>(null);
  const [message, setMessage] = useState("Chargement...");

  useEffect(() => {
    if (!salarie) {
      return;
    }

    getServiceSchedules(salarie.idPoste)
      .then((resultat) => {
        setPlanning(resultat);
        setMessage("");
      })
      .catch(() => setMessage("Impossible de charger vos horaires."));
  }, [salarie]);

  const horaire = planning?.horaires.find((h) => h.id === salarie?.idHoraire);

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <AppHeader title="Mes horaires" subtitle="Votre affectation actuelle." />

      {planning ? (
        <>
          <MenuCard title="Service" text={planning.service.nom} />
          <MenuCard title="Poste" text={planning.poste.nom} />
          <MenuCard
            title="Horaire"
            text={
              horaire
                ? `${horaire.libelle} · ${horaire.heureDebut.slice(0, 5)}–${horaire.heureFin.slice(0, 5)}`
                : "Non renseigné"
            }
          />
        </>
      ) : null}

      {message ? <Text style={styles.note}>{message}</Text> : null}

      <Text style={styles.note}>
        Votre affectation est gérée par un administrateur. Contactez-le pour demander une modification.
      </Text>

      <Pressable style={loginStyles.button} onPress={() => router.back()}>
        <Text style={loginStyles.buttonText}>Retour au profil</Text>
      </Pressable>
    </ScrollView>
  );
}