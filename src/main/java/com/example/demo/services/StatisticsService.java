package com.example.demo.services;

import com.example.demo.DTO.DashboardStats;
import com.example.demo.entities.Order;
import com.example.demo.entities.Product;
import com.example.demo.entities.Status;
import com.example.demo.repositories.ClientRepository;
import com.example.demo.repositories.OrderRepository;
import com.example.demo.repositories.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StatisticsService {
    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    public DashboardStats getDashboardStats() {
        long totalClients = clientRepository.count();
        long totalProducts = productRepository.count();
        long totalOrders = orderRepository.countTotalOrders();
        long pendingOrdersCount = orderRepository.countByStatus(Status.EN_ATTENTE);
        long shippedOrdersCount = orderRepository.countByStatus(Status.EXPEDIEE);
        long deliveredOrdersCount = orderRepository.countByStatus(Status.LIVREE);

        // Low stock products list (threshold: 10)
        List<Product> lowStockProducts = productRepository.findLowStockProductsList(10);

        // Top product
        List<Product> topProducts = orderRepository.findTopProducts(PageRequest.of(0, 1));
        Product topProduct = topProducts.isEmpty() ? null : topProducts.get(0);

        // Recent orders (latest 5 orders)
        List<Order> recentOrders = orderRepository.findAll(
                PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "dateCommande"))
        ).getContent();

        return DashboardStats.builder()
                .totalClients(totalClients)
                .totalProducts(totalProducts)
                .totalOrders(totalOrders)
                .pendingOrdersCount(pendingOrdersCount)
                .shippedOrdersCount(shippedOrdersCount)
                .deliveredOrdersCount(deliveredOrdersCount)
                .lowStockProducts(lowStockProducts)
                .topProduct(topProduct)
                .recentOrders(recentOrders)
                .build();
    }
}
