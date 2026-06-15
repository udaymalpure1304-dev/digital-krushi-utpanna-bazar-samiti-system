package com.krushi.bazar.repository;
import com.krushi.bazar.model.Sale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SaleRepository extends JpaRepository<Sale, Long> {
    List<Sale> findByCompanyId(Long companyId);
    List<Sale> findByTransportId(Long transportId);
    List<Sale> findByProductName(String productName);
}
