package com.krushi.bazar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import com.krushi.bazar.util.CalcUtil;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "sales")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Sale {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Company is required")
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "transport_id")
    private Transport transport;

    @NotBlank(message = "Product name is required")
    private String productName;

    private String productCategory;
    private String variety;

    @NotNull(message = "Quantity is required")
    @DecimalMin(value = "0.001", message = "Quantity must be greater than 0")
    @Column(precision = 12, scale = 3)
    private BigDecimal quantity;

    @NotBlank(message = "Unit is required")
    private String unit;

    @NotNull(message = "Rate per unit is required")
    @DecimalMin(value = "0.01", message = "Rate per unit must be greater than 0")
    @Column(precision = 12, scale = 2)
    private BigDecimal ratePerUnit;

    @Column(precision = 14, scale = 2)
    private BigDecimal totalAmount;

    /** Approximate purchase cost basis for this quantity/product, used for Profit/Loss. */
    @Column(precision = 14, scale = 2)
    private BigDecimal costAmount;

    /** totalAmount - costAmount */
    @Column(precision = 14, scale = 2)
    private BigDecimal profitLoss;

    private String qualityGrade;
    private LocalDate saleDate;

    @Min(value = 0, message = "Bag count cannot be negative")
    private Integer bagCount;

    private String invoiceNumber;
    private String paymentStatus; // Pending, Advance Paid, Partial, Paid

    @DecimalMin(value = "0", message = "Advance paid cannot be negative")
    @Column(precision = 14, scale = 2)
    private BigDecimal advancePaid;

    @Column(precision = 14, scale = 2)
    private BigDecimal pendingAmount;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        recalc();
    }

    /** Total Amount = Quantity x Rate Per Unit. Pending = Total - Advance. */
    public void recalc() {
        this.totalAmount = CalcUtil.total(quantity, ratePerUnit);
        this.pendingAmount = CalcUtil.pending(totalAmount, advancePaid);
        if (totalAmount != null && costAmount != null) {
            this.profitLoss = totalAmount.subtract(costAmount);
        }
    }
}
