package com.arthur.wallet.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "accounts")
public class Account {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private AccountType type;

    @Convert(converter = MoneyConverter.class) @Column(nullable = false)
    private BigDecimal initialBalance;

    public Long getId() { return id; }
    public String getName() { return name; }
    public AccountType getType() { return type; }
    public BigDecimal getInitialBalance() { return initialBalance; }

    public void update(String name, AccountType type, BigDecimal initialBalance) {
        this.name = name;
        this.type = type;
        this.initialBalance = initialBalance;
    }
}
