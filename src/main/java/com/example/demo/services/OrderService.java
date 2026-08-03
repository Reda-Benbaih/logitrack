package com.example.demo.services;

import com.example.demo.entities.*;
import com.example.demo.repositories.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class OrderService {
    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private OrderLineRepository orderLineRepository;
    @Autowired
    private ProductRepository productRepository;

    public Order createOrder(Order order) {
        if (order.getDateCommande() == null) {
            order.setDateCommande(LocalDate.now());
        }
        if (order.getStatus() == null) {
            order.setStatus(Status.EN_ATTENTE);
        }

        // Save the order details first
        Order savedOrder = orderRepository.save(order);

        // Process order lines if any are provided in the payload
        if (order.getOrderLines() != null && !order.getOrderLines().isEmpty()) {
            for (OrderLine line : order.getOrderLines()) {
                Product product = productRepository.findById(line.getProduct().getId())
                        .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id : " + line.getProduct().getId()));

                if (product.getQuantityStock() < line.getQuantity()) {
                    throw new RuntimeException("Stock insuffisant pour le produit: " + product.getName() 
                            + " (Disponible: " + product.getQuantityStock() + ")");
                }

                // Decrement stock
                product.setQuantityStock(product.getQuantityStock() - line.getQuantity());
                productRepository.save(product);

                line.setOrder(savedOrder);
                line.setProduct(product);
                orderLineRepository.save(line);
            }
        }
        return savedOrder;
    }

    public OrderLine addProductToOrder(int orderId, int productId, int quantity) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée avec l'id : " + orderId));
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id : " + productId));

        if (product.getQuantityStock() >= quantity) {
            product.setQuantityStock(product.getQuantityStock() - quantity);
            productRepository.save(product);

            OrderLine line = new OrderLine();
            line.setOrder(order);
            line.setProduct(product);
            line.setQuantity(quantity);
            return orderLineRepository.save(line);
        } else {
            throw new RuntimeException("Stock insuffisant pour le produit: " + product.getName());
        }
    }

    public List<Order> getAllOrdersList() {
        return orderRepository.findAll();
    }

    public Page<Order> getAllOrders(Pageable pageable) {
        return orderRepository.findAll(pageable);
    }

    public Order getOrderById(int id) {
        return orderRepository.findById(id).orElse(null);
    }

    public Order updateStatus(int id, Status newStatus) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée avec l'id : " + id));
        order.setStatus(newStatus);
        return orderRepository.save(order);
    }

    public Page<Order> getOrdersByClient(int clientId, Pageable pageable) {
        return orderRepository.findByClientId(clientId, pageable);
    }

    public Page<Order> getOrdersByStatus(Status status, Pageable pageable) {
        return orderRepository.findByStatus(status, pageable);
    }

    public List<Order> getOrdersByClientList(int clientId) {
        return orderRepository.findByClientId(clientId);
    }

    public long getTotalOrdersCount() {
        return orderRepository.countTotalOrders();
    }

    public Product getTopProduct() {
        List<Product> topProducts = orderRepository.findTopProducts(PageRequest.of(0, 1));
        return topProducts.isEmpty() ? null : topProducts.get(0);
    }
}