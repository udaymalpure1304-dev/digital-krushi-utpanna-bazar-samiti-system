package com.krushi.bazar.repository;
import com.krushi.bazar.model.Transport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TransportRepository extends JpaRepository<Transport, Long> {
    Optional<Transport> findByVehicleNumber(String vehicleNumber);
    List<Transport> findByOwnerNameContainingIgnoreCase(String name);
    List<Transport> findByVehicleNumberContainingIgnoreCase(String vehicleNumber);
    boolean existsByVehicleNumber(String vehicleNumber);
    boolean existsByVehicleNumberAndIdNot(String vehicleNumber, Long id);
}
