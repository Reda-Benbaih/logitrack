package com.example.demo.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "orderLignes")
public class orderLine {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private int quantity;
}
