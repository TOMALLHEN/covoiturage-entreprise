import type { Classement } from "../types/leaderboard.types";
import { apiFetch } from "./apiClient";

export function getLeaderboard() {
  return apiFetch<Classement[]>("/api/classement");
}