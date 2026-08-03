package com.example.demo.mapper;

import com.example.demo.DTO.request.ProductRequestDTO;
import com.example.demo.DTO.response.ProductResponseDTO;
import com.example.demo.model.Product;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProductMapper {
    ProductResponseDTO toDTO(Product product);
    Product toEntity(ProductRequestDTO request);
    void updateEntityFromDTO(ProductRequestDTO request, @MappingTarget Product product);
}
