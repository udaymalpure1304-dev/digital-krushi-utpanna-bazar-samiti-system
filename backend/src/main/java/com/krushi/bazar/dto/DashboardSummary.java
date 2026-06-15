package com.krushi.bazar.dto;

import lombok.*;
import java.math.BigDecimal;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardSummary {
    private long totalFarmers;
    private long totalPurchases;
    private long totalCompanies;
    private long totalSales;
    private long totalTransports;
    private long totalLabourEntries;
    private long totalExpenseEntries;

    private BigDecimal totalPurchaseValue;
    private BigDecimal totalSaleValue;
    private BigDecimal totalProfitLoss;

    private BigDecimal totalExpenseAmount;
    private BigDecimal monthlyExpenseAmount;
    private BigDecimal paidExpenseAmount;
    private BigDecimal pendingExpenseAmount;

    private BigDecimal totalSalePending;
    private BigDecimal totalLabourPending;
}
