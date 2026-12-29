export type Trajet = {
  idTrajet: number;
  adresseDepart: string;
  latitudeDepart: number;
  longitudeDepart: number;
  adresseArrivee: string;
  latitudeArrivee: number;
  longitudeArrivee: number;
  departPrevuLe: string;
  arriveePrevueLe: string;
  placesProposees: number;
  statut: string;
  termineLe: string | null;
  creeLe: string;
  idConducteur: number;
  idVehicule: number;
};