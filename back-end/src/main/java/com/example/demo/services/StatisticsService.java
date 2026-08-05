package com.example.demo.services;

import com.example.demo.DTO.response.DashboardStats;
import com.example.demo.DTO.response.OrderResponseDTO;
import com.example.demo.DTO.response.ProductResponseDTO;
import com.example.demo.mapper.OrderMapper;
import com.example.demo.mapper.ProductMapper;
import com.example.demo.model.Product;
import com.example.demo.model.Status;
import com.example.demo.repositories.ClientRepository;
import com.example.demo.repositories.OrderRepository;
import com.example.demo.repositories.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StatisticsService {
    private final ClientRepository clientRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    private final ProductMapper productMapper;
    private final OrderMapper orderMapper;

    public DashboardStats getDashboardStats() {
        long totalClients = clientRepository.count();
        long totalProducts = productRepository.count();
        long totalOrders = orderRepository.countTotalOrders();
        long pendingOrdersCount = orderRepository.countByStatus(Status.EN_ATTENTE);
        long expiredOrdersCount = orderRepository.countByStatus(Status.EXPIREE);
        long deliveredOrdersCount = orderRepository.countByStatus(Status.LIVREE);

        // Low stock products list (threshold: 10)
        List<ProductResponseDTO> lowStockProducts = productRepository.findLowStockProductsList(10).stream()
                .map(productMapper::toDTO)
                .toList();

        // Top product
        List<Product> topProducts = orderRepository.findTopProducts(PageRequest.of(0, 1));
        ProductResponseDTO topProduct = topProducts.isEmpty() ? null : productMapper.toDTO(topProducts.get(0));

        // Recent orders (latest 5 orders)
        List<OrderResponseDTO> recentOrders = orderRepository.findAll(
                PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "dateCommande"))
        ).getContent().stream()
                .map(orderMapper::toDTO)
                .toList();

        return DashboardStats.builder()
                .totalClients(totalClients)
                .totalProducts(totalProducts)
                .totalOrders(totalOrders)
                .pendingOrdersCount(pendingOrdersCount)
                .expiredOrdersCount(expiredOrdersCount)
                .deliveredOrdersCount(deliveredOrdersCount)
                .lowStockProducts(lowStockProducts)
                .topProduct(topProduct)
                .recentOrders(recentOrders)
                .build();
    }
}
