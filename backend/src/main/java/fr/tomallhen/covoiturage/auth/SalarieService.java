package fr.tomallhen.covoiturage.auth;

import fr.tomallhen.covoiturage.horaire.Horaire;
import fr.tomallhen.covoiturage.horaire.HoraireRepository;
import fr.tomallhen.covoiturage.poste.Poste;
import fr.tomallhen.covoiturage.poste.PosteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class SalarieService {

    private final SalarieRepository salarieRepository;
    private final PosteRepository posteRepository;
    private final HoraireRepository horaireRepository;

    public SalarieService(
            SalarieRepository salarieRepository,
            PosteRepository posteRepository,
            HoraireRepository horaireRepository
    ) {
        this.salarieRepository = salarieRepository;
        this.posteRepository = posteRepository;
        this.horaireRepository = horaireRepository;
    }

    @Transactional(readOnly = true)
    public List<SalarieResponse> lister() {
        return salarieRepository.findAll().stream()
                .map(SalarieResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    // consultation via l'id pour l'admin
    public SalarieResponse consulter(Long id) {
        return SalarieResponse.from(trouverParId(id));
    }

    @Transactional(readOnly = true)
    // consultation via l'email pour le salarie
    public SalarieResponse consulterMonProfil(String emailSalarie) {
        return SalarieResponse.from(trouverParEmail(emailSalarie));
    }

    @Transactional
    // le salarie modifie son profil
    public SalarieResponse modifierMonProfil(
            SalarieProfilRequest request,
            String emailSalarie
    ) {
        Salarie salarie = trouverParEmail(emailSalarie);
        salarie.setNom(request.nom());
        salarie.setPrenom(request.prenom());
        salarie.setAdresseDomicile(request.adresseDomicile());
        return SalarieResponse.from(salarieRepository.save(salarie));
    }

    @Transactional
    // l'admin modifie l'affectation du salarie
    public SalarieResponse modifierAffectation(
            Long id,
            SalarieAffectationRequest request
    ) {
        Salarie salarie = trouverParId(id);
        Poste poste = posteRepository.findById(request.idPoste())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Le poste demandé est introuvable."
                ));

        Horaire horaire = null;
        if (request.idHoraire() != null) {
            horaire = horaireRepository.findById(request.idHoraire())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "L'horaire demandé est introuvable."
                    ));

            if (!poste.getServiceEntreprise().getId()
                    .equals(horaire.getServiceEntreprise().getId())) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Le poste et l'horaire doivent appartenir au même service."
                );
            }
        }

        salarie.setPoste(poste);
        salarie.setHoraire(horaire);
        return SalarieResponse.from(salarieRepository.save(salarie));
    }

    // ajout de ces 2 fonctions pour trouver l'id et l'email
    private Salarie trouverParId(Long id) {
        return salarieRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Le salarié demandé est introuvable."
                ));
    }

    private Salarie trouverParEmail(String email) {
        return salarieRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Le salarié connecté est introuvable."
                ));
    }
}
