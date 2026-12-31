import type { Horaire } from "../types/schedule.types";
import type { Trajet } from "../types/trip.types";

// Écart maximum accepté entre le trajet et l'horaire de travail
const MARGE_MINUTES = 60;

// "09:30:00" ou "2027-01-05T09:30:00" devient un nombre de minutes
function toMinutes(value: string) {
  const [hours, minutes] = value.slice(value.indexOf("T") + 1).split(":");
  return Number(hours) * 60 + Number(minutes);
}

// Aller : on arrive avant le début. Retour : on part après la fin.
export function isCompatible(trajet: Trajet, horaire: Horaire) {
  const avantDebut = toMinutes(horaire.heureDebut) - toMinutes(trajet.arriveePrevueLe);
  const apresFin = toMinutes(trajet.departPrevuLe) - toMinutes(horaire.heureFin);

  return [avantDebut, apresFin].some((ecart) => ecart >= 0 && ecart <= MARGE_MINUTES);
}