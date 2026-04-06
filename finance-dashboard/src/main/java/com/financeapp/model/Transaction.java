package com.financeapp.model;

import com.financeapp.enums.TransactionType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "transactions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double amount;

    @Enumerated(EnumType.STRING)
    private TransactionType type;

    private LocalDate date;

    private String notes;

    // 🔗 Many transactions → one category
    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;

    // 🔗 Many transactions → one user
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}