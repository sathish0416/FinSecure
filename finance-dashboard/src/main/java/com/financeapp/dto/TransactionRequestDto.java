package com.financeapp.dto;

import com.financeapp.enums.TransactionType;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class TransactionRequestDto {

    @NotNull
    private Double amount;

    @NotNull
    private TransactionType type;

    @NotNull
    private Long categoryId;

    @NotNull
    private Long userId;

    private LocalDate date;

    private String notes;
}