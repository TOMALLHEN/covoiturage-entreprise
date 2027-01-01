import { useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import { AppHeader } from "../../src/components/AppHeader";
import { Input } from "../../src/components/Input";
import { MenuCard } from "../../src/components/MenuCard";
import { useAuth } from "../../src/context/AuthContext";
import { accountStyles as styles } from "../../src/styles/account/account.styles";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { theme } from "../../src/theme";
import { getCurrentAddress } from "../../src/utils/locationUtils";

export default function InformationScreen() {
  const { salarie, updateProfile } = useAuth();
  const [prenom, setPrenom] = useState(salarie?.prenom ?? "");
  const [nom, setNom] = useState(salarie?.nom ?? "");
  const [adresse, setAdresse] = useState(salarie?.adresseDomicile ?? "");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleLocate() {
    setMessage("Recherche de votre position...");
    try {
      setAdresse(await getCurrentAddress());
      setMessage("");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Position indisponible.");
    }
  }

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

  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <AppHeader title="Mes informations" subtitle="Modifiez vos informations personnelles." />

      <Input label="Prénom" value={prenom} onChangeText={setPrenom} />
      <Input label="Nom" value={nom} onChangeText={setNom} />
      <Input label="Adresse du domicile" value={adresse} onChangeText={setAdresse} />
      <Pressable onPress={handleLocate}>
        <Text style={styles.link}>Utiliser ma position actuelle</Text>
      </Pressable>

      <MenuCard title="Adresse e-mail" text={salarie?.email ?? ""} />
      <MenuCard title="Poste et horaire" text="Affectation gérée par l'administration" />

      {message ? <Text style={styles.link}>{message}</Text> : null}

      <Pressable style={loginStyles.button} onPress={handleSave} disabled={submitting}>
        <Text style={loginStyles.buttonText}>
          {submitting ? "Enregistrement..." : "Enregistrer"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}