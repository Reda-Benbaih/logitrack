package com.example.demo.DTO.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductRequestDTO {
    @NotBlank(message = "Le nom du produit est obligatoire")
    private String name;

    @NotBlank(message = "La catégorie du produit est obligatoire")
    private String category;

    @NotNull(message = "Le prix du produit est obligatoire")
    @Min(value = 0, message = "Le prix doit être positif")
    private Double price;

    @NotNull(message = "La quantité en stock est obligatoire")
    @Min(value = 0, message = "La quantité en stock doit être positive")
    private Integer quantityStock;
}
