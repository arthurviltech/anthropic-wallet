package com.arthur.wallet.service;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Cálculo puro de balances, sin dependencias de Spring ni de JPA. */
public final class BalanceCalculator {
    public record Movement(Long accountId, BigDecimal amount, boolean income) {}

    public record Result(BigDecimal total, BigDecimal income, BigDecimal expense,
                         Map<Long, BigDecimal> byAccount) {}

    private BalanceCalculator() {}

    public static Result calculate(Map<Long, BigDecimal> initialBalances, List<Movement> movements) {
        Map<Long, BigDecimal> byAccount = new LinkedHashMap<>(initialBalances);
        BigDecimal income = BigDecimal.ZERO;
        BigDecimal expense = BigDecimal.ZERO;
        for (Movement m : movements) {
            if (m.income()) {
                income = income.add(m.amount());
                byAccount.merge(m.accountId(), m.amount(), BigDecimal::add);
            } else {
                expense = expense.add(m.amount());
                byAccount.merge(m.accountId(), m.amount().negate(), BigDecimal::add);
            }
        }
        BigDecimal total = byAccount.values().stream().reduce(BigDecimal.ZERO, BigDecimal::add);
        return new Result(total, income, expense, byAccount);
    }
}
