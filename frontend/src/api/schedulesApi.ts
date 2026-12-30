import type { Horaire, Poste, Service } from "../types/schedule.types";
import { apiFetch } from "./apiClient";

// Le service d'un salarié se déduit de son poste
export async function getServiceSchedules(idPoste: number) {
  const poste = await apiFetch<Poste>(`/api/postes/${idPoste}`);

  const [service, horaires] = await Promise.all([
    apiFetch<Service>(`/api/services/${poste.idService}`),
    apiFetch<Horaire[]>("/api/horaires"),
  ]);

  return {
    poste,
    service,
    horaires: horaires.filter((h) => h.idService === poste.idService),
  };
}

export function getPostes() {
  return apiFetch<Poste[]>("/api/postes");
}

export function getSchedules() {
  return apiFetch<Horaire[]>("/api/horaires");
}