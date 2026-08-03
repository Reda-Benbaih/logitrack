package com.example.demo.DTO.response;

import com.example.demo.model.Role;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private UserResponse user;
    private Role role;
}
