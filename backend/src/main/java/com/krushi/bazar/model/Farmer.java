package com.krushi.bazar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "farmers")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Farmer {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Full name is required")
    @Size(max = 120, message = "Full name must be under 120 characters")
    @Column(nullable = false)
    private String fullName;

    @Column(unique = true)
    private String farmerCode;

    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Mobile number must be 10 digits starting with 6-9")
    private String mobileNumber;

    @Pattern(regexp = "^$|^[6-9]\\d{9}$", message = "Alternate mobile must be 10 digits starting with 6-9")
    private String alternateMobile;

    private String village;
    private String taluka;
    private String district;
    private String state;

    @Pattern(regexp = "^$|^[1-9]\\d{5}$", message = "Pincode must be 6 digits and not start with 0")
    private String pincode;

    @Pattern(regexp = "^$|^\\d{12}$", message = "Aadhar number must be exactly 12 digits")
    private String aadharNumber;

    @Pattern(regexp = "^$|^\\d{9,18}$", message = "Bank account number must be 9-18 digits")
    @Column(length = 20)
    private String bankAccountNumber;

    @Pattern(regexp = "^$|^[A-Z]{4}0[A-Z0-9]{6}$", message = "Invalid IFSC code format (e.g. SBIN0001234)")
    @Column(length = 11)
    private String ifscCode;

    private String bankName;
    private String bankBranch;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(updatable = false)
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @JsonIgnore
    @OneToMany(mappedBy = "farmer", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Purchase> purchases;

    @PrePersist protected void onCreate(){ createdAt = LocalDateTime.now(); updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate(){ updatedAt = LocalDateTime.now(); }
}
