import type { Trajet } from "../types/trip.types";
import { apiFetch } from "./apiClient";

export function getTrips() {
  return apiFetch<Trajet[]>("/api/trajets");
}

export function getTrip(id: number) {
  return apiFetch<Trajet>(`/api/trajets/${id}`);
}

export type NouveauTrajet = Pick<
  Trajet,
  | "adresseDepart"
  | "latitudeDepart"
  | "longitudeDepart"
  | "adresseArrivee"
  | "latitudeArrivee"
  | "longitudeArrivee"
  | "departPrevuLe"
  | "arriveePrevueLe"
  | "placesProposees"
  | "idVehicule"
>;

export function createTrip(trajet: NouveauTrajet) {
  return apiFetch<Trajet>("/api/trajets", {
    method: "POST",
    body: JSON.stringify(trajet),
  });
}

export function getMyTrips() {
  return apiFetch<Trajet[]>("/api/trajets/mes-trajets");
}

export function cancelTrip(id: number) {
  return apiFetch<Trajet>(`/api/trajets/${id}/annulation`, {
    method: "POST",
  });
}

export function updateTrip(id: number, trajet: NouveauTrajet) {
  return apiFetch<Trajet>(`/api/trajets/${id}`, {
    method: "PUT",
    body: JSON.stringify(trajet),
  });
}