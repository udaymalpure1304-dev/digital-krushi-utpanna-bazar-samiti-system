package com.krushi.bazar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import com.krushi.bazar.util.CalcUtil;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "purchases")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Purchase {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Farmer is required")
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "farmer_id", nullable = false)
    private Farmer farmer;

    @NotBlank(message = "Product name is required")
    private String productName;

    private String productCategory;
    private String variety;

    @NotNull(message = "Quantity is required")
    @DecimalMin(value = "0.001", message = "Quantity must be greater than 0")
    @Column(precision = 12, scale = 3)
    private BigDecimal quantity;

    @NotBlank(message = "Unit is required")
    private String unit; // Kg, Quintal, Ton, Piece, Bag

    @NotNull(message = "Rate per unit is required")
    @DecimalMin(value = "0.01", message = "Rate per unit must be greater than 0")
    @Column(precision = 12, scale = 2)
    private BigDecimal ratePerUnit;

    @Column(precision = 14, scale = 2)
    private BigDecimal totalAmount;

    private String qualityGrade;
    private LocalDate purchaseDate;

    @Min(value = 0, message = "Bag count cannot be negative")
    private Integer bagCount;

    private String vehicleNumber;
    private String receiptNumber;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        recalcTotal();
    }

    /** Total Amount = Quantity x Rate Per Unit (always recomputed server-side). */
    public void recalcTotal() {
        this.totalAmount = CalcUtil.total(quantity, ratePerUnit);
    }
}
