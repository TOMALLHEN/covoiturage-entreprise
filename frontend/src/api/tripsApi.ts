import type { Trajet } from "../types/trip.types";
import { apiFetch } from "./apiClient";

export function getTrips() {
  return apiFetch<Trajet[]>("/api/trajets");
}