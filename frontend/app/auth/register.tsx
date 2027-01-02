import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { ApiError } from "../../src/api/apiClient";
import { register } from "../../src/api/authApi";
import { getPostes, getSchedules } from "../../src/api/schedulesApi";
import { AppHeader } from "../../src/components/AppHeader";
import { Input } from "../../src/components/Input";
import { useAuth } from "../../src/context/AuthContext";
import { loginStyles } from "../../src/styles/auth/login.styles";
import { registerStyles as styles } from "../../src/styles/auth/register.styles";
import { theme } from "../../src/theme";
import type { Horaire, Poste } from "../../src/types/schedule.types";
import { getCurrentAddress } from "../../src/utils/locationUtils";

const EMPTY_FORM = {
  nom: "",
  prenom: "",
  email: "",
  motDePasse: "",
  adresseDomicile: "",
};

export default function RegisterScreen() {
  const { login } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [postes, setPostes] = useState<Poste[]>([]);
  const [horaires, setHoraires] = useState<Horaire[]>([]);
  const [poste, setPoste] = useState<Poste | null>(null);
  const [idHoraire, setIdHoraire] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // ----- Chargement des postes et horaires -----
  useEffect(() => {
    Promise.all([getPostes(), getSchedules()])
      .then(([listePostes, listeHoraires]) => {
        setPostes(listePostes);
        setHoraires(listeHoraires);
      })
      .catch(() => setMessage("Impossible de charger les postes."));
  }, []);

  function update(field: keyof typeof EMPTY_FORM, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  // ----- Géolocalisation -----
  async function handleLocate() {
    setMessage("Recherche de votre position...");
    try {
      update("adresseDomicile", await getCurrentAddress());
      setMessage("");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Position indisponible.");
    }
  }

  // ----- Inscription -----
  async function handleRegister() {
    const email = form.email.trim();

    if (!form.nom.trim() || !form.prenom.trim() || !form.adresseDomicile.trim()) {
      return setMessage("Remplissez le nom, le prénom et l'adresse.");
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return setMessage("Saisissez un e-mail valide.");
    }
    if (form.motDePasse.length < 8) {
      return setMessage("Le mot de passe doit contenir au moins 8 caractères.");
    }
    if (!poste) {
      return setMessage("Choisissez votre poste.");
    }

    setSubmitting(true);
    setMessage("");
    try {
      await register({ ...form, email, idPoste: poste.id, idHoraire });
      await login(email, form.motDePasse);
    } catch (e) {
      setMessage(
        e instanceof ApiError && e.status === 409
          ? "Cet e-mail est déjà utilisé."
          : "L'inscription a échoué."
      );
      setSubmitting(false);
    }
  }

  // Seuls les horaires du service du poste choisi sont proposés
  const horairesDuService = horaires.filter((h) => h.idService === poste?.idService);

  // ----- Affichage -----
  return (
    <ScrollView
      style={theme.layout.screen}
      contentContainerStyle={[styles.content, { paddingTop: theme.spacing.md }]}
      contentInsetAdjustmentBehavior="automatic"      
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <AppHeader title="Créer mon compte" subtitle="Vos informations professionnelles." />

      <View style={styles.row}>
        <View style={styles.half}>
          <Input label="Prénom" value={form.prenom} onChangeText={(v) => update("prenom", v)} />
        </View>
        <View style={styles.half}>
          <Input label="Nom" value={form.nom} onChangeText={(v) => update("nom", v)} />
        </View>
      </View>
      <Input
        label="E-mail"
        value={form.email}
        onChangeText={(v) => update("email", v)}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
      />
      <Input
        label="Mot de passe"
        placeholder="8 caractères minimum"
        value={form.motDePasse}
        onChangeText={(v) => update("motDePasse", v)}
        secureTextEntry
      />
      <Input
        label="Adresse du domicile"
        value={form.adresseDomicile}
        onChangeText={(v) => update("adresseDomicile", v)}
      />
      <Pressable onPress={handleLocate}>
        <Text style={styles.link}>Utiliser ma position actuelle</Text>
      </Pressable>

      <Text style={loginStyles.label}>Poste</Text>
      <View style={styles.options}>
        {postes.map((p) => (
          <Pressable
            key={p.id}
            style={[styles.option, p.id === poste?.id && styles.selected]}
            onPress={() => {
              setPoste(p);
              setIdHoraire(null);
            }}
          >
            <Text>{p.nom}</Text>
          </Pressable>
        ))}
      </View>

      {horairesDuService.length > 0 ? (
        <>
          <Text style={loginStyles.label}>Horaire • facultatif</Text>
          <View style={styles.options}>
            {horairesDuService.map((h) => (
              <Pressable
                key={h.id}
                style={[styles.option, h.id === idHoraire && styles.selected]}
                onPress={() => setIdHoraire(h.id)}
              >
                <Text>
                  {h.libelle} ({h.heureDebut.slice(0, 5)} - {h.heureFin.slice(0, 5)})
                </Text>
              </Pressable>
            ))}
          </View>
        </>
      ) : null}

      {message ? <Text style={styles.link}>{message}</Text> : null}

      <Pressable style={loginStyles.button} onPress={handleRegister} disabled={submitting}>
        <Text style={loginStyles.buttonText}>
          {submitting ? "Inscription..." : "Créer mon compte"}
        </Text>
      </Pressable>

      <Link href="/auth/login" style={styles.link}>
        Déjà inscrit ? Se connecter
      </Link>
    </ScrollView>
  );
}