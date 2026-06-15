package com.krushi.bazar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "companies")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Company {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Company name is required")
    @Size(max = 150, message = "Company name must be under 150 characters")
    @Column(nullable = false)
    private String companyName;

    @Column(unique = true)
    private String companyCode;

    private String contactPersonName;

    @Pattern(regexp = "^$|^[6-9]\\d{9}$", message = "Mobile number must be 10 digits starting with 6-9")
    private String mobileNumber;

    @Pattern(regexp = "^$|^[6-9]\\d{9}$", message = "Alternate mobile must be 10 digits starting with 6-9")
    private String alternateMobile;

    @Pattern(regexp = "^$|^[\\w.+-]+@[\\w-]+\\.[a-zA-Z]{2,}$", message = "Invalid email format")
    private String email;

    @Column(columnDefinition = "TEXT")
    private String address;

    private String city;
    private String district;
    private String state;

    @Pattern(regexp = "^$|^[1-9]\\d{5}$", message = "Pincode must be 6 digits and not start with 0")
    private String pincode;

    @Pattern(regexp = "^$|^\\d{2}[A-Z]{5}\\d{4}[A-Z]{1}[A-Z\\d]{1}[Z]{1}[A-Z\\d]{1}$", message = "Invalid GST number format")
    private String gstNumber;

    @Pattern(regexp = "^$|^[A-Z]{5}\\d{4}[A-Z]{1}$", message = "Invalid PAN number format")
    private String panNumber;

    private String companyType;

    @Pattern(regexp = "^$|^\\d{9,18}$", message = "Bank account number must be 9-18 digits")
    private String bankAccountNumber;

    @Pattern(regexp = "^$|^[A-Z]{4}0[A-Z0-9]{6}$", message = "Invalid IFSC code format")
    private String ifscCode;

    private String bankName;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(updatable = false)
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @JsonIgnore
    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Sale> sales;

    @PrePersist protected void onCreate(){ createdAt = LocalDateTime.now(); updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate(){ updatedAt = LocalDateTime.now(); }
}
