package com.financeapp.controller;

import com.financeapp.dto.TransactionRequestDto;
import com.financeapp.enums.TransactionType;
import com.financeapp.model.Transaction;
import com.financeapp.service.TransactionService;

import jakarta.validation.Valid;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Transaction create(@Valid @RequestBody TransactionRequestDto request) {
        return transactionService.createTransaction(request);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','ANALYST')")
    public List<Transaction> getAll() {
        return transactionService.getAllTransactions();
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Transaction update(@PathVariable Long id,
            @RequestBody TransactionRequestDto request) {
        return transactionService.updateTransaction(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String delete(@PathVariable Long id) {
        transactionService.deleteTransaction(id);
        return "Transaction deleted successfully";
    }

    @GetMapping("/filter")
    @PreAuthorize("hasAnyRole('ADMIN','ANALYST')")
    public List<Transaction> filter(
            @RequestParam(required = false) TransactionType type,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) LocalDate date) {
        return transactionService.filterTransactions(
                type,
                categoryId,
                date);
    }
}
