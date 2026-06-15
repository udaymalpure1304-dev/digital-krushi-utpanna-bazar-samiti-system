package com.krushi.bazar.repository;
import com.krushi.bazar.model.Purchase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PurchaseRepository extends JpaRepository<Purchase, Long> {
    List<Purchase> findByFarmerId(Long farmerId);
    List<Purchase> findByProductNameContainingIgnoreCase(String productName);
    List<Purchase> findByProductName(String productName);
}
