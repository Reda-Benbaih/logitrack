package com.example.demo.DTO.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClientRequestDTO {
    @NotBlank(message = "Le nom du client est obligatoire")
    private String name;

    @NotBlank(message = "L'email du client est obligatoire")
    @Email(message = "L'email du client doit être valide")
    private String email;

    private Long phone;
    private String city;
}
