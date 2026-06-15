package com.krushi.bazar.controller;

import com.krushi.bazar.model.*;
import com.krushi.bazar.repository.*;
import com.krushi.bazar.util.CalcUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@RestController
@RequestMapping("/api/sales")
@CrossOrigin(origins = "*")
public class SaleController {

    @Autowired private SaleRepository repo;
    @Autowired private CompanyRepository compRepo;
    @Autowired private TransportRepository transRepo;
    @Autowired private PurchaseRepository purchRepo;

    @GetMapping
    public ResponseEntity<List<Sale>> all() {
        return ResponseEntity.ok(repo.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Sale> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/company/{companyId}")
    public ResponseEntity<List<Sale>> byCompany(@PathVariable Long companyId) {
        return ResponseEntity.ok(repo.findByCompanyId(companyId));
    }

    /**
     * Available stock (in Kg-equivalent) for a product = total purchased(Kg) - total already sold(Kg),
     * EXCLUDING the sale identified by excludeSaleId (used when editing an existing sale).
     */
    private BigDecimal availableStockKg(String productName, Long excludeSaleId) {
        BigDecimal purchasedKg = purchRepo.findByProductName(productName).stream()
                .map(p -> CalcUtil.toKg(p.getQuantity(), p.getUnit()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal soldKg = repo.findByProductName(productName).stream()
                .filter(s -> excludeSaleId == null || !s.getId().equals(excludeSaleId))
                .map(s -> CalcUtil.toKg(s.getQuantity(), s.getUnit()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return purchasedKg.subtract(soldKg);
    }

    /** Weighted-average purchase rate per Kg for a product (used to compute cost basis / profit). */
    private BigDecimal avgPurchaseRatePerKg(String productName) {
        List<Purchase> purchases = purchRepo.findByProductName(productName);
        BigDecimal totalValue = BigDecimal.ZERO;
        BigDecimal totalKg = BigDecimal.ZERO;
        for (Purchase p : purchases) {
            BigDecimal kg = CalcUtil.toKg(p.getQuantity(), p.getUnit());
            totalKg = totalKg.add(kg);
            if (p.getTotalAmount() != null) totalValue = totalValue.add(p.getTotalAmount());
        }
        if (totalKg.compareTo(BigDecimal.ZERO) == 0) return BigDecimal.ZERO;
        return totalValue.divide(totalKg, 4, RoundingMode.HALF_UP);
    }

    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody Sale s) {
        if (s.getCompany() == null || s.getCompany().getId() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Company is required"));
        }
        Optional<Company> company = compRepo.findById(s.getCompany().getId());
        if (company.isEmpty()) return ResponseEntity.badRequest().body(Map.of("error", "Company not found"));
        s.setCompany(company.get());

        if (s.getTransport() != null && s.getTransport().getId() != null) {
            transRepo.findById(s.getTransport().getId()).ifPresent(s::setTransport);
        } else {
            s.setTransport(null);
        }

        // ---- STOCK VALIDATION: cannot sell more than what's available ----
        BigDecimal saleQtyKg = CalcUtil.toKg(s.getQuantity(), s.getUnit());
        BigDecimal availableKg = availableStockKg(s.getProductName(), null);
        if (saleQtyKg.compareTo(availableKg) > 0) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", "Insufficient stock for " + s.getProductName() +
                            ". Available: " + availableKg.stripTrailingZeros().toPlainString() + " Kg, " +
                            "Requested: " + saleQtyKg.stripTrailingZeros().toPlainString() + " Kg"
            ));
        }

        // ---- COST BASIS for Profit/Loss ----
        BigDecimal avgRatePerKg = avgPurchaseRatePerKg(s.getProductName());
        BigDecimal costAmount = avgRatePerKg.multiply(saleQtyKg).setScale(2, RoundingMode.HALF_UP);
        s.setCostAmount(costAmount);

        if (s.getInvoiceNumber() == null || s.getInvoiceNumber().isEmpty()) {
            s.setInvoiceNumber("INV" + String.format("%05d", repo.count() + 1));
        }

        s.recalc(); // Total = Qty x Rate; Pending = Total - Advance; Profit/Loss = Total - Cost
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(s));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @Valid @RequestBody Sale s) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        Optional<Company> company = compRepo.findById(s.getCompany().getId());
        if (company.isEmpty()) return ResponseEntity.badRequest().body(Map.of("error", "Company not found"));
        s.setId(id);
        s.setCompany(company.get());

        if (s.getTransport() != null && s.getTransport().getId() != null) {
            transRepo.findById(s.getTransport().getId()).ifPresent(s::setTransport);
        } else {
            s.setTransport(null);
        }

        BigDecimal saleQtyKg = CalcUtil.toKg(s.getQuantity(), s.getUnit());
        BigDecimal availableKg = availableStockKg(s.getProductName(), id);
        if (saleQtyKg.compareTo(availableKg) > 0) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", "Insufficient stock for " + s.getProductName() +
                            ". Available: " + availableKg.stripTrailingZeros().toPlainString() + " Kg, " +
                            "Requested: " + saleQtyKg.stripTrailingZeros().toPlainString() + " Kg"
            ));
        }

        BigDecimal avgRatePerKg = avgPurchaseRatePerKg(s.getProductName());
        s.setCostAmount(avgRatePerKg.multiply(saleQtyKg).setScale(2, RoundingMode.HALF_UP));

        s.recalc();
        return ResponseEntity.ok(repo.save(s));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
