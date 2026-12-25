package com.arthur.wallet.model;

import jakarta.persistence.*;

@Entity
@Table(name = "categories")
public class Category {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private MovementType type;

    public Long getId() { return id; }
    public String getName() { return name; }
    public MovementType getType() { return type; }

    public void update(String name, MovementType type) {
        this.name = name;
        this.type = type;
    }
}
