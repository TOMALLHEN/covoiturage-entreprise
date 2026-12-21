package fr.tomallhen.covoiturage.vehicule;

import fr.tomallhen.covoiturage.auth.Salarie;
import fr.tomallhen.covoiturage.auth.SalarieRepository;
import fr.tomallhen.covoiturage.trajet.TrajetRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class VehiculeService {

    private final VehiculeRepository vehiculeRepository;
    private final SalarieRepository salarieRepository;
    private final TrajetRepository trajetRepository;

    public VehiculeService(
            VehiculeRepository vehiculeRepository,
            SalarieRepository salarieRepository,
            TrajetRepository trajetRepository
    ) {
        this.vehiculeRepository = vehiculeRepository;
        this.salarieRepository = salarieRepository;
        this.trajetRepository = trajetRepository;
    }

    @Transactional(readOnly = true)
    public List<VehiculeResponse> lister(String emailSalarie) {
        Salarie proprietaire = trouverSalarie(emailSalarie);
        return vehiculeRepository.findByProprietaire_IdSalarie(
                proprietaire.getIdSalarie()
                ).stream()
                .map(VehiculeResponse::from)
               .toList();
    }

    @Transactional(readOnly = true)
    public VehiculeResponse consulter(Long id, String emailSalarie) {
        return VehiculeResponse.from(trouverVehiculeProprietaire(id, emailSalarie));
    }

    @Transactional
    public VehiculeResponse creer(
            VehiculeRequest request,
            String emailSalarie
    ) {
        Salarie proprietaire = trouverSalarie(emailSalarie);
        Vehicule vehicule = new Vehicule(
                request.marque(),
                request.modele(),
                request.placesPassagers(),
                proprietaire
        );
        return VehiculeResponse.from(vehiculeRepository.save(vehicule));
    }

    @Transactional
    public VehiculeResponse modifier(
            Long id,
            VehiculeRequest request,
            String emailSalarie
    ) {
        Vehicule vehicule = trouverVehiculeProprietaire(id, emailSalarie);
        vehicule.setMarque(request.marque());
        vehicule.setModele(request.modele());
        vehicule.setPlacesPassagers(request.placesPassagers());
        return VehiculeResponse.from(vehiculeRepository.save(vehicule));
    }

    @Transactional
    public void supprimer(Long id, String emailSalarie) {
        Vehicule vehicule = trouverVehiculeProprietaire(id, emailSalarie);
        if (trajetRepository.existsByVehicule_IdVehicule(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Ce véhicule est utilisé par un ou plusieurs trajets."
            );
        }
        vehiculeRepository.delete(vehicule);
    }

    // Ajout de cette fonction pour pouvoir lister les véhicules du propriétaire et d'en créer de nouveaux
    private Salarie trouverSalarie(String email) {
        return salarieRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Le salarié connecté est introuvable."
                ));
    }

    // Ajout de cette fonction pour pouvoir consulter, modifier ou supprimer un véhicule appartenant a un propriétaire
    private Vehicule trouverVehiculeProprietaire(Long id, String emailSalarie) {
        Salarie proprietaire = trouverSalarie(emailSalarie);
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
