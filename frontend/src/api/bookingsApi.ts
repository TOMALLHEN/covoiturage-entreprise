import type { Participation } from "../types/booking.types";
import { apiFetch } from "./apiClient";

export function bookTrip(idTrajet: number) {
  return apiFetch<Participation>("/api/participations", {
    method: "POST",
    body: JSON.stringify({ idTrajet }),
  });
}