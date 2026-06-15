package com.krushi.bazar.repository;
import com.krushi.bazar.model.Labour;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface LabourRepository extends JpaRepository<Labour, Long> {
    List<Labour> findByWorkDate(LocalDate date);
    List<Labour> findByPaymentStatus(String status);
}
