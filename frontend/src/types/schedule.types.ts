export type Poste = {
  id: number;
  nom: string;
  idService: number;
};

export type Service = {
  id: number;
  nom: string;
};

export type Horaire = {
  id: number;
  libelle: string;
  heureDebut: string;
  heureFin: string;
  idService: number;
};