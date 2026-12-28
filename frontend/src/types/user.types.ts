export type Salarie = {
  idSalarie: number;
  nom: string;
  prenom: string;
  email: string;
  role: "SALARIE" | "ADMIN";
  adresseDomicile: string;
  creeLe: string;
  idPoste: number;
  idHoraire: number | null;
};