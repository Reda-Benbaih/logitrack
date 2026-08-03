package com.example.demo.DTO.response;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductResponseDTO {
    private int id;
    private String name;
    private String category;
    private double price;
    private int quantityStock;
}
