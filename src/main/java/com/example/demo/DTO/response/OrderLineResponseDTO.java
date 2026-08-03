package com.example.demo.DTO.response;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderLineResponseDTO {
    private int id;
    private int quantity;
    private ProductResponseDTO product;
}
