package com.example.demo.mapper;

import com.example.demo.DTO.response.OrderResponseDTO;
import com.example.demo.DTO.response.OrderLineResponseDTO;
import com.example.demo.model.Order;
import com.example.demo.model.OrderLine;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", uses = {ClientMapper.class, ProductMapper.class}, unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface OrderMapper {

    OrderResponseDTO toDTO(Order order);

    OrderLineResponseDTO toDTO(OrderLine orderLine);
}
