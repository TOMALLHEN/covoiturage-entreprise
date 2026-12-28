import type { Salarie } from "../types/user.types";
import { apiFetch } from "./apiClient";

export function getMyProfile() {
  return apiFetch<Salarie>("/api/salaries/me");
}