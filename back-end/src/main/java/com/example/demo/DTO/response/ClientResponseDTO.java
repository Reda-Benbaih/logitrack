package com.example.demo.DTO.response;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClientResponseDTO {
    private int id;
    private String name;
    private String email;
    private Long phone;
    private String city;
}
