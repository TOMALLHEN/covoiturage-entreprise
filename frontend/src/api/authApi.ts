import type { Salarie } from "../types/user.types";
import { apiFetch } from "./apiClient";

export function getMyProfile() {
  return apiFetch<Salarie>("/api/salaries/me");
}

export type Inscription = {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
  adresseDomicile: string;
  idPoste: number;
  idHoraire: number | null;
};

export function register(inscription: Inscription) {
  return apiFetch<Salarie>("/api/auth/inscription", {
    method: "POST",
    body: JSON.stringify(inscription),
  });
}