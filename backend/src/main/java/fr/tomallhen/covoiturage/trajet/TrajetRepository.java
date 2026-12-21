package fr.tomallhen.covoiturage.trajet;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import jakarta.persistence.LockModeType;

import java.util.List;

public interface TrajetRepository extends JpaRepository<Trajet, Long> {

    List<Trajet> findByConducteur_IdSalarie(Long idSalarie);

    boolean existsByVehicule_IdVehicule(Long idVehicule);

    // Verrouille le trajet pendant une réservation pour éviter de dépasser le nombre de places.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select t from Trajet t where t.idTrajet = :id")
    java.util.Optional<Trajet> findByIdForUpdate(@Param("id") Long id);
}
