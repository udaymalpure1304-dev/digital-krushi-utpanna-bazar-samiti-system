package com.krushi.bazar.repository;
import com.krushi.bazar.model.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {
    List<Company> findByCompanyNameContainingIgnoreCase(String name);
    boolean existsByCompanyNameIgnoreCaseAndIdNot(String name, Long id);
    boolean existsByCompanyNameIgnoreCase(String name);
}
