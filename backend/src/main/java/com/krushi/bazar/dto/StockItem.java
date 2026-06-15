package com.krushi.bazar.dto;

import lombok.*;
import java.math.BigDecimal;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class StockItem {
    private String productName;
    private String unit;              // primary/display unit (Kg)
    private BigDecimal purchasedQty;   // total purchased, normalized to Kg
    private BigDecimal soldQty;        // total sold, normalized to Kg
    private BigDecimal remainingQty;   // purchasedQty - soldQty (Kg)
    private BigDecimal purchaseValue;  // sum of purchase totalAmount
    private BigDecimal saleValue;      // sum of sale totalAmount
    private BigDecimal pendingSaleAmount; // sum of sale pendingAmount
    private BigDecimal avgPurchaseRate;   // purchaseValue / purchasedQty(Kg) -- approx
    private BigDecimal estimatedStockValue; // remainingQty(Kg) * avgPurchaseRate
}
