-- Services
insert into services(nom)
select v.nom from (values ('Informatique'), ('Comptabilité'), ('Production'), ('Entretien')) as v(nom)
where not exists (select 1 from services s where s.nom = v.nom);

-- Postes
insert into postes(nom, id_service)
select v.poste, s.id_service
from (values
  ('Développeur', 'Informatique'),
  ('Comptable', 'Comptabilité'),
  ('Opérateur de production', 'Production'),
  ('Agent d''entretien', 'Entretien')
) as v(poste, service)
join services s on s.nom = v.service
where not exists (select 1 from postes p where p.nom in (v.poste, 'Developpeur') and p.id_service = s.id_service);

-- Horaires
insert into horaires(libelle, heure_debut, heure_fin, id_service)
select v.libelle, v.debut::time, v.fin::time, s.id_service
from (values
  ('Journee', '09:00', '17:00', 'Informatique'),
  ('Journée', '09:00', '17:00', 'Comptabilité'),
  ('Équipe du matin', '05:00', '13:00', 'Production'),
  ('Équipe d''après-midi', '13:00', '21:00', 'Production'),
  ('Après-midi', '13:00', '21:00', 'Entretien')
) as v(libelle, debut, fin, service)
join services s on s.nom = v.service
where not exists (select 1 from horaires h where h.libelle = v.libelle and h.id_service = s.id_service);