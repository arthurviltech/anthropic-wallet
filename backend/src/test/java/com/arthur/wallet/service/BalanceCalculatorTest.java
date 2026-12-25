package com.arthur.wallet.service;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.arthur.wallet.service.BalanceCalculator.Movement;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;

class BalanceCalculatorTest {
    private static BigDecimal money(String value) { return new BigDecimal(value); }

    @Test
    void addsIncomeAndSubtractsExpensePerAccount() {
        var result = BalanceCalculator.calculate(
                Map.of(1L, money("100.10"), 2L, money("-50.00")),
                List.of(new Movement(1L, money("0.20"), true),
                        new Movement(1L, money("30.05"), false),
                        new Movement(2L, money("10.00"), false)));

        assertEquals(money("70.25"), result.byAccount().get(1L));
        assertEquals(money("-60.00"), result.byAccount().get(2L));
        assertEquals(money("10.25"), result.total());
        assertEquals(money("0.20"), result.income());
        assertEquals(money("40.05"), result.expense());
    }
}
