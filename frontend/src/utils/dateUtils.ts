// "2027-01-05T08:30:00" devient "05/01 à 08:30"
export function formatDateTime(value: string) {
  const [date, time] = value.split("T");
  const [, month, day] = date.split("-");
  return `${day}/${month} à ${time.slice(0, 5)}`;
}