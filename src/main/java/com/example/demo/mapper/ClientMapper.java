package com.example.demo.mapper;

import com.example.demo.DTO.request.ClientRequestDTO;
import com.example.demo.DTO.response.ClientResponseDTO;
import com.example.demo.model.Client;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ClientMapper {
    ClientResponseDTO toDTO(Client client);
    Client toEntity(ClientRequestDTO request);
    void updateEntityFromDTO(ClientRequestDTO request, @MappingTarget Client client);
}
