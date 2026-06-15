package com.krushi.bazar.repository;
import com.krushi.bazar.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findByExpenseType(String type);
    List<Expense> findByPaymentStatus(String status);
    List<Expense> findByExpenseDateBetween(LocalDate start, LocalDate end);
}
