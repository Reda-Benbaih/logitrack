package com.example.demo.DTO;

import com.example.demo.entities.Order;
import com.example.demo.entities.Product;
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
    private long shippedOrdersCount;
    private long deliveredOrdersCount;
    private List<Product> lowStockProducts;
    private Product topProduct;
    private List<Order> recentOrders;
}
