package fr.tomallhen.covoiturage.participation;

import fr.tomallhen.covoiturage.auth.Salarie;
import fr.tomallhen.covoiturage.auth.SalarieRepository;
import fr.tomallhen.covoiturage.trajet.Trajet;
import fr.tomallhen.covoiturage.trajet.TrajetRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ParticipationService {

    private static final String TRAJET_PUBLIE = "PUBLIE";
    private static final String RESERVEE = "RESERVEE";
    private static final String VALIDEE = "VALIDEE";
    private static final String ANNULEE = "ANNULEE";

    private final ParticipationRepository participationRepository;
    private final SalarieRepository salarieRepository;
    private final TrajetRepository trajetRepository;

    public ParticipationService(
            ParticipationRepository participationRepository,
            SalarieRepository salarieRepository,
            TrajetRepository trajetRepository
    ) {
        this.participationRepository = participationRepository;
        this.salarieRepository = salarieRepository;
        this.trajetRepository = trajetRepository;
    }

    @Transactional(readOnly = true)
    public List<ParticipationResponse> listerMesParticipations(String emailSalarie) {
        Salarie salarie = trouverSalarie(emailSalarie);
        return participationRepository.findBySalarie_IdSalarie(salarie.getIdSalarie())
                .stream().map(ParticipationResponse::from).toList();
    }

    // Liste les participations d'un trajet après avoir vérifié que le salarié est le conducteur
    @Transactional(readOnly = true)
    public List<ParticipationResponse> listerPourTrajet(Long idTrajet, String emailSalarie) {
        Salarie conducteur = trouverSalarie(emailSalarie);
        Trajet trajet = trouverTrajet(idTrajet);
        verifierConducteur(trajet, conducteur);
        return participationRepository.findByTrajet_IdTrajet(idTrajet)
                .stream().map(ParticipationResponse::from).toList();
    }

    @Transactional
    public ParticipationResponse reserver(ParticipationRequest request, String emailSalarie) {
        Salarie passager = trouverSalarie(emailSalarie);
        // Le verrou sur le trajet sérialise les réservations concurrentes pour ce trajet.
        Trajet trajet = trajetRepository.findByIdForUpdate(request.idTrajet())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Le trajet demandé est introuvable."));

        if (!TRAJET_PUBLIE.equals(trajet.getStatut()) || trajet.getDepartPrevuLe() == null
                || !trajet.getDepartPrevuLe().isAfter(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ce trajet n'est plus ouvert aux réservations.");
        }
        if (trajet.getConducteur().getIdSalarie().equals(passager.getIdSalarie())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Le conducteur ne peut pas réserver son propre trajet.");
        }

        Participation participation = participationRepository
                .findBySalarie_IdSalarieAndTrajet_IdTrajet(passager.getIdSalarie(), trajet.getIdTrajet())
                .orElseGet(Participation::new);
        if (participation.getIdParticipation() != null && !ANNULEE.equals(participation.getStatut())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Une participation existe déjà pour ce trajet.");
        }

        long placesOccupees = participationRepository.findByTrajet_IdTrajet(trajet.getIdTrajet())
                .stream().filter(p -> RESERVEE.equals(p.getStatut()) || VALIDEE.equals(p.getStatut()))
                .count();
        if (trajet.getPlacesProposees() == null || placesOccupees >= trajet.getPlacesProposees()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Il ne reste plus de place sur ce trajet.");
        }

        participation.setSalarie(passager);
        participation.setTrajet(trajet);
        participation.setStatut(RESERVEE);
        participation.setReserveLe(LocalDateTime.now());
        participation.setValideLe(null);
        return ParticipationResponse.from(participationRepository.save(participation));
    }

    // Annule la participation du salarié connecté si pas déjà validée
    @Transactional
    public ParticipationResponse annuler(Long id, String emailSalarie) {
        Salarie salarie = trouverSalarie(emailSalarie);
        Participation participation = trouverParticipation(id);
        if (!participation.getSalarie().getIdSalarie().equals(salarie.getIdSalarie())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "La participation demandée est introuvable.");
        }
        if (VALIDEE.equals(participation.getStatut())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Une participation validée ne peut pas être annulée.");
        }
        if (!ANNULEE.equals(participation.getStatut())) {
            participation.setStatut(ANNULEE);
            participation.setValideLe(null);
            participationRepository.save(participation);
        }
        return ParticipationResponse.from(participation);
    }

    // Le conducteur valide une réservation apres le depart du trajet
    @Transactional
    public ParticipationResponse valider(Long id, String emailSalarie) {
        Salarie salarie = trouverSalarie(emailSalarie);
        Participation participation = trouverParticipation(id);
        Trajet trajet = participation.getTrajet();
        verifierConducteur(trajet, salarie);
        if (!RESERVEE.equals(participation.getStatut())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Seule une réservation active peut être validée.");
        }
        if (trajet.getDepartPrevuLe() == null || trajet.getDepartPrevuLe().isAfter(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "La participation ne peut être validée qu'après le départ du trajet.");
        }
        participation.setStatut(VALIDEE);
        participation.setValideLe(LocalDateTime.now());
        return ParticipationResponse.from(participationRepository.save(participation));
    }

    // Trouve le salarié en fonction de son email
    private Salarie trouverSalarie(String email) {
        return salarieRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Le salarié connecté est introuvable."));
    }

    // Trouve le trajet demandé, sinon erreur
    private Trajet trouverTrajet(Long id) {
        return trajetRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Le trajet demandé est introuvable."));
    }

    // Recherche une participation à partir de son identifiant
    private Participation trouverParticipation(Long id) {
        return participationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "La participation demandée est introuvable."));
    }

    // Vérifie que le salarié est le conducteur
    private void verifierConducteur(Trajet trajet, Salarie salarie) {
        if (!trajet.getConducteur().getIdSalarie().equals(salarie.getIdSalarie())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Le trajet demandé est introuvable.");
        }
    }
}
