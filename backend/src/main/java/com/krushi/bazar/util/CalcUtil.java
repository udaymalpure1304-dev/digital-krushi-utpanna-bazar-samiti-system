package com.krushi.bazar.util;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Centralized calculation helper.
 *
 * IMPORTANT: Total Amount = Quantity x Rate Per Unit
 * The "unit" (Kg / Quintal / Ton / Piece / Bag) is just a LABEL that describes
 * what the entered quantity represents. The rate-per-unit entered by the user
 * is ASSUMED to already be the rate for that same unit
 * (e.g. "Rate per Quintal" if unit = Quintal).
 *
 * Therefore the formula is always a straightforward multiplication:
 *   50 KG   x ₹25/KG      = ₹1250
 *   3 Quintal x ₹4000/Quintal = ₹12000
 *   10 Bag  x ₹500/Bag    = ₹5000
 *
 * This class also exposes a KG-equivalent conversion (used purely for the
 * Stock module, so quantities expressed in different units can be aggregated
 * on a single, comparable scale).
 */
public class CalcUtil {

    private CalcUtil() {}

    /** Standard conversion factors to Kg, used ONLY for stock aggregation. */
    public static BigDecimal toKgFactor(String unit) {
        if (unit == null) return BigDecimal.ONE;
        switch (unit.trim().toLowerCase()) {
            case "quintal": return new BigDecimal("100");
            case "ton":     return new BigDecimal("1000");
            case "kg":      return BigDecimal.ONE;
            // Piece / Bag / unknown -> treat as 1:1 (cannot be converted to weight)
            default: return BigDecimal.ONE;
        }
    }

    /**
     * Total = Quantity x Rate, rounded to 2 decimal places (HALF_UP).
     * Returns null if either input is null (caller should validate before persisting).
     */
    public static BigDecimal total(BigDecimal quantity, BigDecimal rate) {
        if (quantity == null || rate == null) return null;
        return quantity.multiply(rate).setScale(2, RoundingMode.HALF_UP);
    }

    /** Pending = Total - Advance (never negative; floors at 0). */
    public static BigDecimal pending(BigDecimal total, BigDecimal advance) {
        BigDecimal t = total != null ? total : BigDecimal.ZERO;
        BigDecimal a = advance != null ? advance : BigDecimal.ZERO;
        BigDecimal p = t.subtract(a).setScale(2, RoundingMode.HALF_UP);
        return p.compareTo(BigDecimal.ZERO) < 0 ? BigDecimal.ZERO.setScale(2) : p;
    }

    /** Converts an arbitrary-unit quantity into a Kg-equivalent figure for stock aggregation. */
    public static BigDecimal toKg(BigDecimal quantity, String unit) {
        if (quantity == null) return BigDecimal.ZERO;
        return quantity.multiply(toKgFactor(unit)).setScale(3, RoundingMode.HALF_UP);
    }
}
