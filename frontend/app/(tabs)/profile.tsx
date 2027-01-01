import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { getServiceSchedules } from "../../src/api/schedulesApi";
import { getMyVehicles } from "../../src/api/vehiclesApi";
import { AppHeader } from "../../src/components/AppHeader";
import { Input } from "../../src/components/Input";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { profileStyles as styles } from "../../src/styles/tabs/profile.styles";
import { theme } from "../../src/theme";
import type { Vehicule } from "../../src/types/vehicle.types";
import { getCurrentAddress } from "../../src/utils/locationUtils";

type Planning = Awaited<ReturnType<typeof getServiceSchedules>>;

export default function ProfileScreen() {
  const { salarie, logout, updateProfile } = useAuth();
  const [prenom, setPrenom] = useState(salarie?.prenom ?? "");
  const [nom, setNom] = useState(salarie?.nom ?? "");
  const [adresse, setAdresse] = useState(salarie?.adresseDomicile ?? "");
  const [planning, setPlanning] = useState<Planning | null>(null);
  const [vehicule, setVehicule] = useState<Vehicule | null>(null);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // ----- Poste, horaire et véhicule -----
  useFocusEffect(
    useCallback(() => {
      if (!salarie) {
        return;
      }

      Promise.all([getServiceSchedules(salarie.idPoste), getMyVehicles()])
        .then(([horaires, vehicules]) => {
          setPlanning(horaires);
          setVehicule(vehicules[0] ?? null);
        })
        .catch(() => setMessage("Impossible de charger votre profil."));
    }, [salarie])
  );

  // ----- Géolocalisation -----
  async function handleLocate() {
    setMessage("Recherche de votre position...");
    try {
      setAdresse(await getCurrentAddress());
      setMessage("");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Position indisponible.");
    }
  }

  // ----- Enregistrement -----
  async function handleSave() {
    if (!prenom.trim() || !nom.trim() || !adresse.trim()) {
      return setMessage("Remplissez le prénom, le nom et l'adresse.");
    }

    setSubmitting(true);
    setMessage("");
    try {
      await updateProfile({
        prenom: prenom.trim(),
        nom: nom.trim(),
        adresseDomicile: adresse.trim(),
      });
      setMessage("Vos informations sont enregistrées.");
    } catch {
      setMessage("L'enregistrement a échoué.");
    } finally {
      setSubmitting(false);
    }
  }

  const horaire = planning?.horaires.find((h) => h.id === salarie?.idHoraire);

  // ----- Affichage -----
  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <AppHeader title="Mon profil" subtitle="Informations, véhicule et horaire." />

      <View style={styles.row}>
        <View style={styles.half}>
          <Input label="Prénom" value={prenom} onChangeText={setPrenom} />
        </View>
        <View style={styles.half}>
          <Input label="Nom" value={nom} onChangeText={setNom} />
        </View>
      </View>
      <Input label="Adresse du domicile" value={adresse} onChangeText={setAdresse} />
      <Pressable onPress={handleLocate}>
        <Text style={styles.link}>Utiliser ma position actuelle</Text>
      </Pressable>

      <Text style={styles.email}>{salarie?.email}</Text>

      {planning ? (
        <View style={styles.card}>
          <Text style={styles.title}>Poste · {planning.poste.nom}</Text>
          <Text style={styles.text}>
            {planning.service.nom} ·{" "}
            {horaire
              ? `${horaire.libelle} ${horaire.heureDebut.slice(0, 5)}–${horaire.heureFin.slice(0, 5)}`
              : "horaire non renseigné"}
          </Text>
        </View>
      ) : null}

      <Pressable
        style={styles.card}
        onPress={() => router.push("/trips/publish")}
        disabled={!!vehicule}
      >
        <Text style={styles.title}>
          {vehicule ? `Mon véhicule · ${vehicule.marque} ${vehicule.modele}` : "Mon véhicule"}
        </Text>
        <Text style={styles.text}>
          {vehicule ? `${vehicule.placesPassagers} places passagers` : "Ajouter un véhicule ›"}
        </Text>
      </Pressable>

      {message ? <Text style={styles.link}>{message}</Text> : null}

      <Pressable style={loginStyles.button} onPress={handleSave} disabled={submitting}>
        <Text style={loginStyles.buttonText}>
          {submitting ? "Enregistrement..." : "Enregistrer mes informations"}
        </Text>
      </Pressable>
      <Pressable style={[loginStyles.button, loginStyles.secondaryButton]} onPress={logout}>
        <Text style={loginStyles.buttonText}>Se déconnecter</Text>
      </Pressable>

      <Text style={styles.note}>Affectations gérées par un administrateur.</Text>
    </ScrollView>
  );
}