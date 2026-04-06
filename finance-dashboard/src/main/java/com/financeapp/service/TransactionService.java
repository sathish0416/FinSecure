package com.financeapp.service;

import com.financeapp.dto.CategorySummaryDto;
import com.financeapp.dto.MonthlySummaryDto;
import com.financeapp.dto.TransactionRequestDto;
import com.financeapp.enums.TransactionType;
import com.financeapp.model.*;
import com.financeapp.repository.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.financeapp.exception.ApiException;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private UserRepository userRepository;

    public Transaction createTransaction(TransactionRequestDto request) {

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Category not found"));

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

        Transaction transaction = new Transaction();

        transaction.setAmount(request.getAmount());
        transaction.setType(request.getType());
        transaction.setDate(request.getDate());
        transaction.setNotes(request.getNotes());
        transaction.setCategory(category);
        transaction.setUser(user);

        return transactionRepository.save(transaction);
    }

    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    public Transaction updateTransaction(Long id, TransactionRequestDto request) {

        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Transaction not found"));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Category not found"));

        transaction.setAmount(request.getAmount());
        transaction.setType(request.getType());
        transaction.setDate(request.getDate());
        transaction.setNotes(request.getNotes());
        transaction.setCategory(category);

        return transactionRepository.save(transaction);
    }

    public void deleteTransaction(Long id) {

        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Transaction not found"));

        transactionRepository.delete(transaction);
    }

    public List<Transaction> filterTransactions(TransactionType type,
            Long categoryId,
            LocalDate date) {
        return transactionRepository.filterTransactions(type, categoryId, date);
    }

    public Map<String, Double> getDashboardSummary() {

        Double income = transactionRepository.getTotalIncome();
        Double expense = transactionRepository.getTotalExpense();

        Double balance = income - expense;

        Map<String, Double> summary = new HashMap<>();
        summary.put("totalIncome", income);
        summary.put("totalExpense", expense);
        summary.put("netBalance", balance);

        return summary;
    }

    public List<CategorySummaryDto> getCategorySummary() {
        return transactionRepository.getCategorySummary();
    }

    public List<MonthlySummaryDto> getMonthlySummary() {

        List<Object[]> results = transactionRepository.getMonthlySummaryRaw();

        List<MonthlySummaryDto> response = new ArrayList<>();

        for (Object[] row : results) {
            String month = (String) row[0];
            Double total = ((Number) row[1]).doubleValue();

            response.add(new MonthlySummaryDto(month, total));
        }

        return response;
    }
}