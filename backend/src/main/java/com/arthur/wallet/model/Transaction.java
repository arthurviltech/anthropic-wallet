package com.arthur.wallet.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "transactions")
public class Transaction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String description;

    @Convert(converter = MoneyConverter.class) @Column(nullable = false)
    private BigDecimal amount;

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private MovementType type;

    @Convert(converter = LocalDateConverter.class) @Column(nullable = false)
    private LocalDate date;

    @ManyToOne(optional = false) @JoinColumn(name = "account_id")
    private Account account;

    @ManyToOne(optional = false) @JoinColumn(name = "category_id")
    private Category category;

    public Long getId() { return id; }
    public String getDescription() { return description; }
    public BigDecimal getAmount() { return amount; }
    public MovementType getType() { return type; }
    public LocalDate getDate() { return date; }
    public Account getAccount() { return account; }
    public Category getCategory() { return category; }

    public void update(String description, BigDecimal amount, MovementType type,
                       LocalDate date, Account account, Category category) {
        this.description = description;
        this.amount = amount;
        this.type = type;
        this.date = date;
        this.account = account;
        this.category = category;
    }
}
