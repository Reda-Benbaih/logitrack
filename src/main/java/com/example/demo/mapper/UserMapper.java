package com.example.demo.mapper;

import com.example.demo.DTO.request.RegisterRequest;
import com.example.demo.DTO.response.UserResponse;
import com.example.demo.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UserMapper {
    UserResponse toDTO(User user);
    User toEntity(RegisterRequest request);
}
