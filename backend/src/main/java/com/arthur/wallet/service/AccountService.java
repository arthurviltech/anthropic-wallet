package com.arthur.wallet.service;

import com.arthur.wallet.dto.AccountRequest;
import com.arthur.wallet.dto.AccountResponse;
import com.arthur.wallet.exception.BadRequestException;
import com.arthur.wallet.exception.NotFoundException;
import com.arthur.wallet.model.Account;
import com.arthur.wallet.repository.AccountRepository;
import com.arthur.wallet.repository.TransactionRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AccountService {
    private final AccountRepository accounts;
    private final TransactionRepository transactions;

    public AccountService(AccountRepository accounts, TransactionRepository transactions) {
        this.accounts = accounts;
        this.transactions = transactions;
    }

    public List<AccountResponse> findAll() {
        return accounts.findAll().stream().map(AccountResponse::from).toList();
    }

    public AccountResponse findById(Long id) {
        return AccountResponse.from(get(id));
    }

    public AccountResponse create(AccountRequest request) {
        return save(new Account(), request);
    }

    public AccountResponse update(Long id, AccountRequest request) {
        return save(get(id), request);
    }

    public void delete(Long id) {
        Account account = get(id);
        if (transactions.existsByAccountId(id)) {
            throw new BadRequestException("No se puede eliminar una cuenta con transacciones");
        }
        accounts.delete(account);
    }

    private AccountResponse save(Account account, AccountRequest r) {
        account.update(r.name().trim(), r.type(), r.initialBalance());
        return AccountResponse.from(accounts.save(account));
    }

    private Account get(Long id) {
        return accounts.findById(id).orElseThrow(() -> new NotFoundException("Cuenta", id));
    }
}
