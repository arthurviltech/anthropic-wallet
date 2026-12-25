package com.arthur.wallet.dto;

import com.arthur.wallet.model.AccountType;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record AccountRequest(
        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 80, message = "Máximo 80 caracteres") String name,
        @NotNull(message = "El tipo es obligatorio") AccountType type,
        @NotNull(message = "El saldo inicial es obligatorio")
        @Digits(integer = 12, fraction = 2, message = "Máximo 12 enteros y 2 decimales")
        BigDecimal initialBalance) {}
