package com.arthur.wallet.repository;

import com.arthur.wallet.model.Transaction;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findAllByOrderByDateDescIdDesc();
    boolean existsByAccountId(Long accountId);
    boolean existsByCategoryId(Long categoryId);
}
