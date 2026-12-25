package com.arthur.wallet.dto;

import com.arthur.wallet.model.MovementType;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionRequest(
        @NotBlank(message = "La descripción es obligatoria")
        @Size(max = 160, message = "Máximo 160 caracteres") String description,
        @NotNull(message = "El monto es obligatorio")
        @Positive(message = "El monto debe ser mayor a 0")
        @Digits(integer = 12, fraction = 2, message = "Máximo 12 enteros y 2 decimales") BigDecimal amount,
        @NotNull(message = "El tipo es obligatorio") MovementType type,
        @NotNull(message = "La fecha es obligatoria") LocalDate date,
        @NotNull(message = "La cuenta es obligatoria") Long accountId,
        @NotNull(message = "La categoría es obligatoria") Long categoryId) {}
