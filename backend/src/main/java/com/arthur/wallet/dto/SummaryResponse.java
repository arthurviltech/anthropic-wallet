package com.arthur.wallet.dto;

import java.math.BigDecimal;
import java.util.List;

public record SummaryResponse(BigDecimal totalBalance, BigDecimal totalIncome, BigDecimal totalExpense,
        List<AccountBalance> accounts) {
    public record AccountBalance(Long accountId, String name, String type, BigDecimal balance) {}
}
