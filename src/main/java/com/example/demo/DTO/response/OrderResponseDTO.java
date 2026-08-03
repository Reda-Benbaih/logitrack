package com.example.demo.DTO.response;

import com.example.demo.model.Status;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponseDTO {
    private int id;
    private LocalDate dateCommande;
    private Status status;
    private ClientResponseDTO client;
    private List<OrderLineResponseDTO> orderLines;
}
