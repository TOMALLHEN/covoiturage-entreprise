// "2027-01-05T08:30:00" devient "05/01 à 08:30"
export function formatDateTime(value: string) {
  const [date, time] = value.split("T");
  const [, month, day] = date.split("-");
  return `${day}/${month} à ${time.slice(0, 5)}`;
}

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