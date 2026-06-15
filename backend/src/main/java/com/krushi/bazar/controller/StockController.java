package com.krushi.bazar.controller;

import com.krushi.bazar.dto.StockItem;
import com.krushi.bazar.model.Purchase;
import com.krushi.bazar.model.Sale;
import com.krushi.bazar.repository.PurchaseRepository;
import com.krushi.bazar.repository.SaleRepository;
import com.krushi.bazar.util.CalcUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@RestController
@RequestMapping("/api/stock")
@CrossOrigin(origins = "*")
public class StockController {

    @Autowired private PurchaseRepository purchRepo;
    @Autowired private SaleRepository saleRepo;

    /**
     * Product-wise stock summary.
     * remainingQty = purchasedQty(Kg) - soldQty(Kg)
     * estimatedStockValue = remainingQty(Kg) x avgPurchaseRate(per Kg)
     */
    @GetMapping
    public ResponseEntity<List<StockItem>> stock() {
        List<Purchase> purchases = purchRepo.findAll();
        List<Sale> sales = saleRepo.findAll();

        Map<String, BigDecimal> purchasedKg = new LinkedHashMap<>();
        Map<String, BigDecimal> purchaseValue = new LinkedHashMap<>();
        Map<String, BigDecimal> soldKg = new LinkedHashMap<>();
        Map<String, BigDecimal> saleValue = new LinkedHashMap<>();
        Map<String, BigDecimal> pendingSaleAmt = new LinkedHashMap<>();

        for (Purchase p : purchases) {
            String key = p.getProductName();
            BigDecimal kg = CalcUtil.toKg(p.getQuantity(), p.getUnit());
            purchasedKg.merge(key, kg, BigDecimal::add);
            purchaseValue.merge(key, p.getTotalAmount() != null ? p.getTotalAmount() : BigDecimal.ZERO, BigDecimal::add);
        }

        for (Sale s : sales) {
            String key = s.getProductName();
            BigDecimal kg = CalcUtil.toKg(s.getQuantity(), s.getUnit());
            soldKg.merge(key, kg, BigDecimal::add);
            saleValue.merge(key, s.getTotalAmount() != null ? s.getTotalAmount() : BigDecimal.ZERO, BigDecimal::add);
            pendingSaleAmt.merge(key, s.getPendingAmount() != null ? s.getPendingAmount() : BigDecimal.ZERO, BigDecimal::add);
        }

        Set<String> allProducts = new TreeSet<>();
        allProducts.addAll(purchasedKg.keySet());
        allProducts.addAll(soldKg.keySet());

        List<StockItem> result = new ArrayList<>();
        for (String product : allProducts) {
            BigDecimal pKg = purchasedKg.getOrDefault(product, BigDecimal.ZERO);
            BigDecimal sKg = soldKg.getOrDefault(product, BigDecimal.ZERO);
            BigDecimal remaining = pKg.subtract(sKg);
            BigDecimal pVal = purchaseValue.getOrDefault(product, BigDecimal.ZERO);
            BigDecimal sVal = saleValue.getOrDefault(product, BigDecimal.ZERO);
            BigDecimal pendingSale = pendingSaleAmt.getOrDefault(product, BigDecimal.ZERO);

            BigDecimal avgRate = pKg.compareTo(BigDecimal.ZERO) > 0
                    ? pVal.divide(pKg, 4, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;

            BigDecimal estValue = remaining.multiply(avgRate).setScale(2, RoundingMode.HALF_UP);

            result.add(StockItem.builder()
                    .productName(product)
                    .unit("Kg")
                    .purchasedQty(pKg.setScale(2, RoundingMode.HALF_UP))
                    .soldQty(sKg.setScale(2, RoundingMode.HALF_UP))
                    .remainingQty(remaining.setScale(2, RoundingMode.HALF_UP))
                    .purchaseValue(pVal.setScale(2, RoundingMode.HALF_UP))
                    .saleValue(sVal.setScale(2, RoundingMode.HALF_UP))
                    .pendingSaleAmount(pendingSale.setScale(2, RoundingMode.HALF_UP))
                    .avgPurchaseRate(avgRate.setScale(2, RoundingMode.HALF_UP))
                    .estimatedStockValue(estValue)
                    .build());
        }
        return ResponseEntity.ok(result);
    }

    /** Available stock in Kg for a single product — used by frontend for live validation while creating a sale. */
    @GetMapping("/available/{productName}")
    public ResponseEntity<Map<String, Object>> available(@PathVariable String productName) {
        BigDecimal purchasedKg = purchRepo.findByProductName(productName).stream()
                .map(p -> CalcUtil.toKg(p.getQuantity(), p.getUnit()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal soldKg = saleRepo.findByProductName(productName).stream()
                .map(s -> CalcUtil.toKg(s.getQuantity(), s.getUnit()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal available = purchasedKg.subtract(soldKg);
        Map<String, Object> res = new LinkedHashMap<>();
        res.put("productName", productName);
        res.put("purchasedKg", purchasedKg.setScale(2, RoundingMode.HALF_UP));
        res.put("soldKg", soldKg.setScale(2, RoundingMode.HALF_UP));
        res.put("availableKg", available.setScale(2, RoundingMode.HALF_UP));
        return ResponseEntity.ok(res);
    }
}
