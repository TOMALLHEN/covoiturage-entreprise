package fr.tomallhen.covoiturage.classement;

import fr.tomallhen.covoiturage.auth.Salarie;
import fr.tomallhen.covoiturage.auth.SalarieRepository;
import fr.tomallhen.covoiturage.participation.Participation;
import fr.tomallhen.covoiturage.participation.ParticipationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class ClassementService {

    private static final String PARTICIPATION_VALIDEE = "VALIDEE";

    private final SalarieRepository salarieRepository;
    private final ParticipationRepository participationRepository;

    public ClassementService(
            SalarieRepository salarieRepository,
            ParticipationRepository participationRepository
    ) {
        this.salarieRepository = salarieRepository;
        this.participationRepository = participationRepository;
    }

    // Calcule le classement des salariés
    @Transactional(readOnly = true)
    public List<ClassementResponse> consulter() {
        Map<Long, Long> nombreParSalarie = participationRepository.findAll().stream()
                // filtré par paricipations validées uniquement
                .filter(participation -> PARTICIPATION_VALIDEE.equals(participation.getStatut()))
                .map(Participation::getSalarie)
                .map(Salarie::getIdSalarie)
                .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));

        return salarieRepository.findAll().stream()
                .map(salarie -> new ClassementResponse(
                        salarie.getIdSalarie(),
                        salarie.getNom(),
                        salarie.getPrenom(),
                        nombreParSalarie.getOrDefault(salarie.getIdSalarie(), 0L)
                ))
                // trié par nombre décroissant
                .sorted(Comparator.comparingLong(ClassementResponse::nombreCovoiturages)
                        .reversed()
                        .thenComparing(ClassementResponse::nom, String.CASE_INSENSITIVE_ORDER)
                        .thenComparing(ClassementResponse::prenom, String.CASE_INSENSITIVE_ORDER))
                .toList();
    }
}
