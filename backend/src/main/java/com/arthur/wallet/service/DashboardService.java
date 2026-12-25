package com.arthur.wallet.service;

import com.arthur.wallet.dto.SummaryResponse;
import com.arthur.wallet.model.Account;
import com.arthur.wallet.model.MovementType;
import com.arthur.wallet.repository.AccountRepository;
import com.arthur.wallet.repository.TransactionRepository;
import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class DashboardService {
    private final AccountRepository accounts;
    private final TransactionRepository transactions;

    public DashboardService(AccountRepository accounts, TransactionRepository transactions) {
        this.accounts = accounts;
        this.transactions = transactions;
    }

    public SummaryResponse summary() {
        List<Account> all = accounts.findAll();
        Map<Long, BigDecimal> initial = new LinkedHashMap<>();
        all.forEach(a -> initial.put(a.getId(), a.getInitialBalance()));
        var movements = transactions.findAll().stream()
                .map(t -> new BalanceCalculator.Movement(t.getAccount().getId(), t.getAmount(),
                        t.getType() == MovementType.INCOME))
                .toList();
        var result = BalanceCalculator.calculate(initial, movements);
        var balances = all.stream()
                .map(a -> new SummaryResponse.AccountBalance(a.getId(), a.getName(), a.getType().name(),
                        result.byAccount().get(a.getId())))
                .toList();
        return new SummaryResponse(result.total(), result.income(), result.expense(), balances);
    }
}
