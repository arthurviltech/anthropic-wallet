package com.arthur.wallet.dto;

import com.arthur.wallet.model.MovementType;
import com.arthur.wallet.model.Transaction;
import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionResponse(Long id, String description, BigDecimal amount, MovementType type,
        LocalDate date, Long accountId, String accountName, Long categoryId, String categoryName) {
    public static TransactionResponse from(Transaction t) {
        return new TransactionResponse(t.getId(), t.getDescription(), t.getAmount(), t.getType(), t.getDate(),
                t.getAccount().getId(), t.getAccount().getName(),
                t.getCategory().getId(), t.getCategory().getName());
    }
}
