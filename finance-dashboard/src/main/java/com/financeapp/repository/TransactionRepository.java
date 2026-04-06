package com.financeapp.repository;

import com.financeapp.dto.CategorySummaryDto;
import com.financeapp.enums.TransactionType;
import com.financeapp.model.Transaction;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    @Query("SELECT t FROM Transaction t WHERE " +
            "(:type IS NULL OR t.type = :type) AND " +
            "(:categoryId IS NULL OR t.category.id = :categoryId) AND " +
            "(cast(:date as date) IS NULL OR t.date = :date)")
    List<Transaction> filterTransactions(
            @Param("type") TransactionType type,
            @Param("categoryId") Long categoryId,
            @Param("date") LocalDate date);

    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.type = 'INCOME'")
    Double getTotalIncome();

    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.type = 'EXPENSE'")
    Double getTotalExpense();

    @Query("SELECT new com.financeapp.dto.CategorySummaryDto(c.name, SUM(t.amount)) " +
            "FROM Transaction t JOIN t.category c " +
            "GROUP BY c.name")
    List<CategorySummaryDto> getCategorySummary();

    @Query(value = "SELECT TO_CHAR(date, 'YYYY-MM') AS month, SUM(amount) AS total " +
            "FROM transactions " +
            "GROUP BY month " +
            "ORDER BY month", nativeQuery = true)
    List<Object[]> getMonthlySummaryRaw();
}