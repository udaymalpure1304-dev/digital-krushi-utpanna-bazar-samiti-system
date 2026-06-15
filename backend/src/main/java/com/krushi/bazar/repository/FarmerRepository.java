package com.krushi.bazar.repository;
import com.krushi.bazar.model.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FarmerRepository extends JpaRepository<Farmer, Long> {
    List<Farmer> findByFullNameContainingIgnoreCase(String name);
    boolean existsByFarmerCode(String code);
    boolean existsByMobileNumberAndIdNot(String mobile, Long id);
    boolean existsByMobileNumber(String mobile);
}
