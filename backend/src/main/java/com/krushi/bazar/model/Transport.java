package com.krushi.bazar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "transports")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Transport {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Owner name is required")
    private String ownerName;

    @NotBlank(message = "Vehicle number is required")
    @Pattern(regexp = "^[A-Z0-9]{4,15}$", message = "Vehicle number must be 4-15 alphanumeric characters (e.g. MH12AB1234)")
    @Column(nullable = false, unique = true)
    private String vehicleNumber;

    private String transportName;
    private String vehicleType;

    @Pattern(regexp = "^$|^[6-9]\\d{9}$", message = "Mobile number must be 10 digits starting with 6-9")
    private String mobileNumber;

    @Pattern(regexp = "^$|^[6-9]\\d{9}$", message = "Alternate mobile must be 10 digits starting with 6-9")
    private String alternateMobile;

    @Column(columnDefinition = "TEXT")
    private String address;

    private String city;
    private String state;
    private String driverName;

    @Pattern(regexp = "^$|^[6-9]\\d{9}$", message = "Driver mobile must be 10 digits starting with 6-9")
    private String driverMobile;

    private String driverLicenseNumber;
    private String vehicleCapacity;
    private String rcNumber;
    private String insuranceNumber;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(updatable = false)
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @JsonIgnore
    @OneToMany(mappedBy = "transport", fetch = FetchType.LAZY)
    private List<Sale> sales;

    @PrePersist protected void onCreate(){ createdAt = LocalDateTime.now(); updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate(){ updatedAt = LocalDateTime.now(); }
}
