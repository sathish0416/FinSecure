package com.financeapp.dto;

public class MonthlySummaryDto {

    private String month;
    private Double total;

    public MonthlySummaryDto(String month, Double total) {
        this.month = month;
        this.total = total;
    }

    public String getMonth() {
        return month;
    }

    public Double getTotal() {
        return total;
    }
}