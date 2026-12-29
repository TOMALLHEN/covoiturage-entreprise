import type { Vehicule } from "../types/vehicle.types";
import { apiFetch } from "./apiClient";

export function getMyVehicles() {
  return apiFetch<Vehicule[]>("/api/vehicules");
}

export function createVehicle(marque: string, modele: string, placesPassagers: number) {
  return apiFetch<Vehicule>("/api/vehicules", {
    method: "POST",
    body: JSON.stringify({ marque, modele, placesPassagers }),
  });
}