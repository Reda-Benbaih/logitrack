package com.example.demo.DTO.request;

import com.example.demo.model.Status;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderRequestDTO {
    private LocalDate dateCommande;
    private Status status;

    @NotNull(message = "L'identifiant du client est obligatoire")
    private Integer clientId;

    @Valid
    private List<OrderLineRequestDTO> orderLines;
}
