package com.krushi.bazar.controller;

import com.krushi.bazar.dto.DashboardSummary;
import com.krushi.bazar.model.*;
import com.krushi.bazar.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired private FarmerRepository farmerRepo;
    @Autowired private PurchaseRepository purchRepo;
    @Autowired private CompanyRepository compRepo;
    @Autowired private SaleRepository saleRepo;
    @Autowired private TransportRepository transRepo;
    @Autowired private LabourRepository labourRepo;
    @Autowired private ExpenseRepository expenseRepo;

    @GetMapping
    public ResponseEntity<DashboardSummary> summary() {
        List<Purchase> purchases = purchRepo.findAll();
        List<Sale> sales = saleRepo.findAll();
        List<Expense> expenses = expenseRepo.findAll();
        List<Labour> labours = labourRepo.findAll();

        BigDecimal totalPurchaseValue = purchases.stream()
                .map(p -> p.getTotalAmount() != null ? p.getTotalAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalSaleValue = sales.stream()
                .map(s -> s.getTotalAmount() != null ? s.getTotalAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalProfitLoss = sales.stream()
                .map(s -> s.getProfitLoss() != null ? s.getProfitLoss() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalSalePending = sales.stream()
                .map(s -> s.getPendingAmount() != null ? s.getPendingAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalLabourPending = labours.stream()
                .map(l -> l.getPendingAmount() != null ? l.getPendingAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpenseAmount = expenses.stream()
                .map(e -> e.getAmount() != null ? e.getAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal paidExpenseAmount = expenses.stream()
                .filter(e -> "Paid".equalsIgnoreCase(e.getPaymentStatus()))
                .map(e -> e.getAmount() != null ? e.getAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal pendingExpenseAmount = expenses.stream()
                .filter(e -> !"Paid".equalsIgnoreCase(e.getPaymentStatus()))
                .map(e -> e.getAmount() != null ? e.getAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        YearMonth currentMonth = YearMonth.now();
        BigDecimal monthlyExpenseAmount = expenses.stream()
                .filter(e -> e.getExpenseDate() != null && YearMonth.from(e.getExpenseDate()).equals(currentMonth))
                .map(e -> e.getAmount() != null ? e.getAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        DashboardSummary summary = DashboardSummary.builder()
                .totalFarmers(farmerRepo.count())
                .totalPurchases(purchRepo.count())
                .totalCompanies(compRepo.count())
                .totalSales(saleRepo.count())
                .totalTransports(transRepo.count())
                .totalLabourEntries(labourRepo.count())
                .totalExpenseEntries(expenseRepo.count())
                .totalPurchaseValue(totalPurchaseValue.setScale(2, RoundingMode.HALF_UP))
                .totalSaleValue(totalSaleValue.setScale(2, RoundingMode.HALF_UP))
                .totalProfitLoss(totalProfitLoss.setScale(2, RoundingMode.HALF_UP))
                .totalExpenseAmount(totalExpenseAmount.setScale(2, RoundingMode.HALF_UP))
                .monthlyExpenseAmount(monthlyExpenseAmount.setScale(2, RoundingMode.HALF_UP))
                .paidExpenseAmount(paidExpenseAmount.setScale(2, RoundingMode.HALF_UP))
                .pendingExpenseAmount(pendingExpenseAmount.setScale(2, RoundingMode.HALF_UP))
                .totalSalePending(totalSalePending.setScale(2, RoundingMode.HALF_UP))
                .totalLabourPending(totalLabourPending.setScale(2, RoundingMode.HALF_UP))
                .build();

        return ResponseEntity.ok(summary);
    }
}
