package com.arthur.wallet.service;

import com.arthur.wallet.dto.CategoryRequest;
import com.arthur.wallet.dto.CategoryResponse;
import com.arthur.wallet.exception.BadRequestException;
import com.arthur.wallet.exception.NotFoundException;
import com.arthur.wallet.model.Category;
import com.arthur.wallet.repository.CategoryRepository;
import com.arthur.wallet.repository.TransactionRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CategoryService {
    private final CategoryRepository categories;
    private final TransactionRepository transactions;

    public CategoryService(CategoryRepository categories, TransactionRepository transactions) {
        this.categories = categories;
        this.transactions = transactions;
    }

    public List<CategoryResponse> findAll() {
        return categories.findAll().stream().map(CategoryResponse::from).toList();
    }

    public CategoryResponse findById(Long id) {
        return CategoryResponse.from(get(id));
    }

    public CategoryResponse create(CategoryRequest request) {
        return save(new Category(), request);
    }

    public CategoryResponse update(Long id, CategoryRequest request) {
        Category category = get(id);
        if (category.getType() != request.type() && transactions.existsByCategoryId(id)) {
            throw new BadRequestException("No se puede cambiar el tipo de una categoría con transacciones");
        }
        return save(category, request);
    }

    public void delete(Long id) {
        Category category = get(id);
        if (transactions.existsByCategoryId(id)) {
            throw new BadRequestException("No se puede eliminar una categoría con transacciones");
        }
        categories.delete(category);
    }

    private CategoryResponse save(Category category, CategoryRequest r) {
        category.update(r.name().trim(), r.type());
        return CategoryResponse.from(categories.save(category));
    }

    private Category get(Long id) {
        return categories.findById(id).orElseThrow(() -> new NotFoundException("Categoría", id));
    }
}
