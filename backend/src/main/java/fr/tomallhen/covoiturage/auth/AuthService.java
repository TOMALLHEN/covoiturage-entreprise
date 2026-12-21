package fr.tomallhen.covoiturage.auth;

import fr.tomallhen.covoiturage.horaire.Horaire;
import fr.tomallhen.covoiturage.horaire.HoraireRepository;
import fr.tomallhen.covoiturage.poste.Poste;
import fr.tomallhen.covoiturage.poste.PosteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
public class AuthService {

    private final SalarieRepository salarieRepository;
    private final PosteRepository posteRepository;
    private final HoraireRepository horaireRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            SalarieRepository salarieRepository,
            PosteRepository posteRepository,
            HoraireRepository horaireRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.salarieRepository = salarieRepository;
        this.posteRepository = posteRepository;
        this.horaireRepository = horaireRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public SalarieResponse inscrire(SalarieRequest request) {
        if (salarieRepository.existsByEmail(request.email())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cette adresse e-mail est déjà utilisée."
            );
        }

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

        Salarie salarie = new Salarie();
        salarie.setNom(request.nom());
        salarie.setPrenom(request.prenom());
        salarie.setEmail(request.email());
        salarie.setMotDePasseHash(passwordEncoder.encode(request.motDePasse()));
        salarie.setRole("SALARIE");
        salarie.setAdresseDomicile(request.adresseDomicile());
        salarie.setCreeLe(LocalDateTime.now());
        salarie.setPoste(poste);
        salarie.setHoraire(horaire);

        return SalarieResponse.from(salarieRepository.save(salarie));
    }
}
