package com.arthur.wallet.dto;

import com.arthur.wallet.model.Account;
import com.arthur.wallet.model.AccountType;
import java.math.BigDecimal;

public record AccountResponse(Long id, String name, AccountType type, BigDecimal initialBalance) {
    public static AccountResponse from(Account a) {
        return new AccountResponse(a.getId(), a.getName(), a.getType(), a.getInitialBalance());
    }
}
