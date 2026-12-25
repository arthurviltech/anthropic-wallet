package com.arthur.wallet.dto;

import com.arthur.wallet.model.Category;
import com.arthur.wallet.model.MovementType;

public record CategoryResponse(Long id, String name, MovementType type) {
    public static CategoryResponse from(Category c) {
        return new CategoryResponse(c.getId(), c.getName(), c.getType());
    }
}
