package com.example.demo.DTO.response;

import com.example.demo.model.Role;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {
    private int id;
    private String nom;
    private String prenom;
    private String email;
    private Role role;
}
