package com.krushi.bazar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import com.krushi.bazar.util.CalcUtil;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "labour_expenses")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Labour {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Labour name is required")
    private String labourName;

    private String workType;
    private String productName;
    private LocalDate workDate;

    @NotNull(message = "Number of workers is required")
    @Min(value = 1, message = "Number of workers must be at least 1")
    private Integer numberOfWorkers;

    @NotNull(message = "Rate per worker is required")
    @DecimalMin(value = "0.01", message = "Rate per worker must be greater than 0")
    @Column(precision = 10, scale = 2)
    private BigDecimal ratePerWorker;

    @Column(precision = 12, scale = 2)
    private BigDecimal totalAmount;

    private String paymentStatus;

    @DecimalMin(value = "0", message = "Advance paid cannot be negative")
    @Column(precision = 12, scale = 2)
    private BigDecimal advancePaid;

    @Column(precision = 12, scale = 2)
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

    /** Total = Workers x Rate per Worker. Pending = Total - Advance. */
    public void recalc() {
        if (numberOfWorkers != null && ratePerWorker != null) {
            this.totalAmount = ratePerWorker.multiply(BigDecimal.valueOf(numberOfWorkers))
                    .setScale(2, java.math.RoundingMode.HALF_UP);
        }
        this.pendingAmount = CalcUtil.pending(totalAmount, advancePaid);
    }
}
