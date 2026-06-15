package com.krushi.bazar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "expenses")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Expense {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Expense name is required")
    private String expenseName;

    /** Labour Expense, Administration Expense, Sundry Expense, Transport Expense, Other Expense */
    @NotBlank(message = "Expense type is required")
    private String expenseType;

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    @Column(precision = 12, scale = 2)
    private BigDecimal amount;

    @NotNull(message = "Expense date is required")
    private LocalDate expenseDate;

    @Column(columnDefinition = "TEXT")
    private String description;

    /** Paid, Pending, Partial */
    @NotBlank(message = "Payment status is required")
    private String paymentStatus;

    private String paidTo;
    private String paymentMode;
    private String referenceNumber;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
