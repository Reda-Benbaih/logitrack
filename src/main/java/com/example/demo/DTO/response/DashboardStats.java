package com.example.demo.DTO.response;

import lombok.*;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStats {
    private long totalClients;
    private long totalProducts;
    private long totalOrders;
    private long pendingOrdersCount;
    private long expiredOrdersCount;
    private long deliveredOrdersCount;
    private List<ProductResponseDTO> lowStockProducts;
    private ProductResponseDTO topProduct;
    private List<OrderResponseDTO> recentOrders;
}
