import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import { createVehicle } from "../../src/api/vehiclesApi";
import { AppHeader } from "../../src/components/AppHeader";
import { Input } from "../../src/components/Input";
import { accountStyles as styles } from "../../src/styles/account/account.styles";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { theme } from "../../src/theme";

export default function AddVehicleScreen() {
  const [marque, setMarque] = useState("");
  const [modele, setModele] = useState("");
  const [capacite, setCapacite] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSave() {
    const places = Number(capacite);
    if (!marque.trim() || !modele.trim() || !Number.isInteger(places) || places < 1) {
      return setMessage("Remplissez la marque, le modèle et le nombre de places.");
    }

    setSubmitting(true);
    setMessage("");
    try {
      await createVehicle(marque.trim(), modele.trim(), places);
      router.back();
    } catch {
      setMessage("Impossible d'ajouter le véhicule.");
      setSubmitting(false);
    }
  }

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <AppHeader title="Ajouter un véhicule" subtitle="Renseignez ses caractéristiques." />

      <Input label="Marque" value={marque} onChangeText={setMarque} />
      <Input label="Modèle" value={modele} onChangeText={setModele} />
      <Input label="Places passagers" value={capacite} onChangeText={setCapacite} keyboardType="number-pad" />
      <Text style={styles.note}>Indiquez les places disponibles hors conducteur.</Text>

      {message ? <Text style={styles.link}>{message}</Text> : null}

      <Pressable style={loginStyles.button} onPress={handleSave} disabled={submitting}>
        <Text style={loginStyles.buttonText}>Enregistrer le véhicule</Text>
      </Pressable>
      <Pressable style={[loginStyles.button, loginStyles.secondaryButton]} onPress={() => router.back()}>
        <Text style={loginStyles.buttonText}>Annuler</Text>
      </Pressable>
    </ScrollView>
  );
}