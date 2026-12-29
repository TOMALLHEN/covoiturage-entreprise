export type Participation = {
  idParticipation: number;
  idSalarie: number;
  idTrajet: number;
  statut: "RESERVEE" | "VALIDEE" | "ANNULEE";
  reserveLe: string;
  valideLe: string | null;
};