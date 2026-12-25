package com.arthur.wallet.dto;

import com.arthur.wallet.model.MovementType;
import jakarta.validation.constraints.*;

public record CategoryRequest(
        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 80, message = "Máximo 80 caracteres") String name,
        @NotNull(message = "El tipo es obligatorio") MovementType type) {}
