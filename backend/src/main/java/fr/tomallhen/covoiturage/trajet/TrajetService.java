package fr.tomallhen.covoiturage.trajet;

import fr.tomallhen.covoiturage.auth.Salarie;
import fr.tomallhen.covoiturage.auth.SalarieRepository;
import fr.tomallhen.covoiturage.participation.Participation;
import fr.tomallhen.covoiturage.participation.ParticipationRepository;
import fr.tomallhen.covoiturage.vehicule.Vehicule;
import fr.tomallhen.covoiturage.vehicule.VehiculeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TrajetService {

    // Constantes des statuts utilises pour publier ou annuler un trajet et annuler ses participations (utilisées lors du listage, création, modification et annulation d'un trajet)
    private static final String STATUT_PUBLIE = "PUBLIE";
    private static final String STATUT_ANNULE = "ANNULE";
    private static final String STATUT_PARTICIPATION_ANNULEE = "ANNULEE";

    private final TrajetRepository trajetRepository;
    private final SalarieRepository salarieRepository;
    private final VehiculeRepository vehiculeRepository;
    private final ParticipationRepository participationRepository;

    public TrajetService(
            TrajetRepository trajetRepository,
            SalarieRepository salarieRepository,
            VehiculeRepository vehiculeRepository,
            ParticipationRepository participationRepository
    ) {
        this.trajetRepository = trajetRepository;
        this.salarieRepository = salarieRepository;
        this.vehiculeRepository = vehiculeRepository;
        this.participationRepository = participationRepository;
    }

    @Transactional(readOnly = true)
    public List<TrajetResponse> lister() {
        LocalDateTime maintenant = LocalDateTime.now();
        return trajetRepository.findAll().stream()
                .filter(trajet -> STATUT_PUBLIE.equals(trajet.getStatut()))
                .filter(trajet -> trajet.getDepartPrevuLe() != null
                        && trajet.getDepartPrevuLe().isAfter(maintenant))
                .map(TrajetResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    // Liste les trajets du conducteur connecte
    public List<TrajetResponse> listerMesTrajets(String emailSalarie) {
        Salarie conducteur = trouverSalarie(emailSalarie);
        return trajetRepository.findByConducteur_IdSalarie(conducteur.getIdSalarie())
                .stream()
                .map(TrajetResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public TrajetResponse consulter(Long id) {
        return TrajetResponse.from(trouverTrajet(id));
    }

    @Transactional
    // Le salarie cree un trajet avec un vehicule qui lui appartient
    public TrajetResponse creer(
            TrajetRequest request,
            String emailSalarie
    ) {
        Salarie conducteur = trouverSalarie(emailSalarie);
        Vehicule vehicule = trouverVehiculeProprietaire(
                request.idVehicule(), conducteur
        );
        verifierDatesEtCapacite(request, vehicule);

        Trajet trajet = new Trajet();
        remplirTrajet(trajet, request, conducteur, vehicule);
        trajet.setStatut(STATUT_PUBLIE);
        trajet.setCreeLe(LocalDateTime.now());
        return TrajetResponse.from(trajetRepository.save(trajet));
    }

    @Transactional
    // Le conducteur modifie son trajet et conserve assez de places pour les reservations
    public TrajetResponse modifier(
            Long id,
            TrajetRequest request,
            String emailSalarie
    ) {
        Salarie conducteur = trouverSalarie(emailSalarie);
        Trajet trajet = trouverTrajetDuConducteur(id, conducteur);
        if (STATUT_ANNULE.equals(trajet.getStatut())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Un trajet annulé ne peut pas être modifié."
            );
        }

        Vehicule vehicule = trouverVehiculeProprietaire(
                request.idVehicule(), conducteur
        );
        verifierDatesEtCapacite(request, vehicule);
        verifierCapaciteAvecParticipations(trajet, request.placesProposees());

        remplirTrajet(trajet, request, conducteur, vehicule);
        return TrajetResponse.from(trajetRepository.save(trajet));
    }

    @Transactional
    public TrajetResponse annuler(Long id, String emailSalarie) {
        Salarie conducteur = trouverSalarie(emailSalarie);
        Trajet trajet = trouverTrajetDuConducteur(id, conducteur);
        if (!STATUT_ANNULE.equals(trajet.getStatut())) {
            trajet.setStatut(STATUT_ANNULE);
            for (Participation participation :
                    participationRepository.findByTrajet_IdTrajet(id)) {
                if (!STATUT_PARTICIPATION_ANNULEE.equalsIgnoreCase(
                        participation.getStatut())) {
                    participation.setStatut(STATUT_PARTICIPATION_ANNULEE);
                    participation.setValideLe(null);
                    participationRepository.save(participation);
                }
            }
            trajetRepository.save(trajet);
        }
        return TrajetResponse.from(trajet);
    }

    // Copie les donnees de la requete dans le trajet
    private void remplirTrajet(
            Trajet trajet,
            TrajetRequest request,
            Salarie conducteur,
            Vehicule vehicule
    ) {
        trajet.setAdresseDepart(request.adresseDepart());
        trajet.setLatitudeDepart(request.latitudeDepart());
        trajet.setLongitudeDepart(request.longitudeDepart());
        trajet.setAdresseArrivee(request.adresseArrivee());
        trajet.setLatitudeArrivee(request.latitudeArrivee());
        trajet.setLongitudeArrivee(request.longitudeArrivee());
        trajet.setDepartPrevuLe(request.departPrevuLe());
        trajet.setArriveePrevueLe(request.arriveePrevueLe());
        trajet.setPlacesProposees(request.placesProposees());
        trajet.setConducteur(conducteur);
        trajet.setVehicule(vehicule);
    }

    private void verifierDatesEtCapacite(TrajetRequest request, Vehicule vehicule) {
        LocalDateTime maintenant = LocalDateTime.now();
        if (!request.departPrevuLe().isAfter(maintenant)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "La date de départ doit être dans le futur."
            );
        }
        if (!request.arriveePrevueLe().isAfter(request.departPrevuLe())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "La date d'arrivée doit être postérieure à la date de départ."
            );
        }
        if (request.placesProposees() > vehicule.getPlacesPassagers()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Le nombre de places proposées dépasse la capacité du véhicule."
            );
        }
    }

    // Empeche de proposer moins de places qu'il y a de reservations actives
    private void verifierCapaciteAvecParticipations(Trajet trajet, int placesProposees) {
        long reservationsActives = participationRepository
                .findByTrajet_IdTrajet(trajet.getIdTrajet())
                .stream()
                .filter(participation -> !STATUT_PARTICIPATION_ANNULEE
                        .equalsIgnoreCase(participation.getStatut()))
                .count();
        if (placesProposees < reservationsActives) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Le nombre de places proposées ne peut pas être inférieur aux réservations actives."
            );
        }
    }

    // Trouve le salarié en fonction de son email
    private Salarie trouverSalarie(String email) {
        return salarieRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Le salarié connecté est introuvable."
                ));
    }

    // Trouve le trajet demandé, sinon erreur
    private Trajet trouverTrajet(Long id) {
        return trajetRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Le trajet demandé est introuvable."
                ));
    }

    // Verifie que le trajet appartient au conducteur connecte
    private Trajet trouverTrajetDuConducteur(Long id, Salarie conducteur) {
        Trajet trajet = trouverTrajet(id);
        if (!trajet.getConducteur().getIdSalarie()
                .equals(conducteur.getIdSalarie())) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Le trajet demandé est introuvable."
            );
        }
        return trajet;
    }

    // Verifie que le vehicule choisi appartient au conducteur
    private Vehicule trouverVehiculeProprietaire(Long id, Salarie proprietaire) {
        Vehicule vehicule = vehiculeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Le véhicule demandé est introuvable."
                ));
        if (!vehicule.getProprietaire().getIdSalarie()
                .equals(proprietaire.getIdSalarie())) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Le véhicule demandé est introuvable."
            );
        }
        return vehicule;
    }
}
