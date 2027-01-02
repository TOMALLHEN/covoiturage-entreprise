// "05/01/2027" et "08:30" deviennent une Date, ou null si la saisie est fausse
export function parseDateTime(date: string, time: string) {
  const d = date.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  const t = time.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (!d || !t) {
    return null;
  }

  const result = new Date(+d[3], +d[2] - 1, +d[1], +t[1], +t[2]);
  // refuse par exemple le 31/02
  return result.getDate() === +d[1] ? result : null;
}

// Format attendu par le backend, en heure locale
export function toApiDateTime(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`;
}

// "2027-01-05T08:30:00" devient "08:30"
export function formatTime(value: string) {
  return value.split("T")[1].slice(0, 5);
}

// "aujourd'hui", "demain" ou "le 05/01"
export function formatDay(value: string) {
  const day = value.split("T")[0];
  const date = new Date();
  if (day === toApiDateTime(date).split("T")[0]) {
    return "aujourd'hui";
  }
  date.setDate(date.getDate() + 1);
  if (day === toApiDateTime(date).split("T")[0]) {
    return "demain";
  }
  const [, month, number] = day.split("-");
  return `le ${number}/${month}`;
}

// Durée du trajet en minutes
export function durationMinutes(start: string, end: string) {
  return Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60000);
}

// Ajoute les "/" pendant la saisie : "05012027" devient "05/01/2027"
export function maskDate(value: string) {
  const c = value.replace(/\D/g, "").slice(0, 8);
  return [c.slice(0, 2), c.slice(2, 4), c.slice(4)].filter(Boolean).join("/");
}

// Ajoute les ":" pendant la saisie : "0830" devient "08:30"
export function maskTime(value: string) {
  const c = value.replace(/\D/g, "").slice(0, 4);
  return [c.slice(0, 2), c.slice(2)].filter(Boolean).join(":");
}