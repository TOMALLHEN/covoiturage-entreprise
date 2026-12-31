import type { Participation } from "../types/booking.types";
import { apiFetch } from "./apiClient";

export function bookTrip(idTrajet: number) {
  return apiFetch<Participation>("/api/participations", {
    method: "POST",
    body: JSON.stringify({ idTrajet }),
  });
}

export function getMyBookings() {
  return apiFetch<Participation[]>("/api/participations");
}

export function cancelBooking(id: number) {
  return apiFetch<Participation>(`/api/participations/${id}/annulation`, {
    method: "POST",
  });
}

// Réservations d'un de mes trajets (réservé au conducteur)
export function getTripBookings(idTrajet: number) {
  return apiFetch<Participation[]>(`/api/participations/trajet/${idTrajet}`);
}

export function validateBooking(id: number) {
  return apiFetch<Participation>(`/api/participations/${id}/validation`, {
    method: "POST",
  });
}