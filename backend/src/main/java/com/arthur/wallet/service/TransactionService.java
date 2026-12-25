package com.arthur.wallet.service;

import com.arthur.wallet.dto.TransactionRequest;
import com.arthur.wallet.dto.TransactionResponse;
import com.arthur.wallet.exception.BadRequestException;
import com.arthur.wallet.exception.NotFoundException;
import com.arthur.wallet.model.Account;
import com.arthur.wallet.model.Category;
import com.arthur.wallet.model.Transaction;
import com.arthur.wallet.repository.AccountRepository;
import com.arthur.wallet.repository.CategoryRepository;
import com.arthur.wallet.repository.TransactionRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class TransactionService {
    private final TransactionRepository transactions;
    private final AccountRepository accounts;
    private final CategoryRepository categories;

    public TransactionService(TransactionRepository transactions, AccountRepository accounts,
                              CategoryRepository categories) {
        this.transactions = transactions;
        this.accounts = accounts;
        this.categories = categories;
    }

    public List<TransactionResponse> findAll() {
        return transactions.findAllByOrderByDateDescIdDesc().stream().map(TransactionResponse::from).toList();
    }

    public TransactionResponse findById(Long id) {
        return TransactionResponse.from(get(id));
    }

    public TransactionResponse create(TransactionRequest request) {
        return save(new Transaction(), request);
    }

    public TransactionResponse update(Long id, TransactionRequest request) {
        return save(get(id), request);
    }

    public void delete(Long id) {
        transactions.delete(get(id));
    }

    private TransactionResponse save(Transaction transaction, TransactionRequest r) {
        // Un id inexistente en el cuerpo es un dato inválido (400), no un recurso de la URL (404).
        Account account = accounts.findById(r.accountId())
                .orElseThrow(() -> new BadRequestException("La cuenta " + r.accountId() + " no existe"));
        Category category = categories.findById(r.categoryId())
                .orElseThrow(() -> new BadRequestException("La categoría " + r.categoryId() + " no existe"));
        if (category.getType() != r.type()) {
            throw new BadRequestException("El tipo de la categoría no coincide con el de la transacción");
        }
        transaction.update(r.description().trim(), r.amount(), r.type(), r.date(), account, category);
        return TransactionResponse.from(transactions.save(transaction));
    }

    private Transaction get(Long id) {
        return transactions.findById(id).orElseThrow(() -> new NotFoundException("Transacción", id));
    }
}
