package com.example.demo.services;

import com.example.demo.entities.*;
import com.example.demo.repositories.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrderService {
    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private OrderLineRepository orderLineRepository;
    @Autowired
    private ProductRepository productRepository;

    public Order createOrder(Order order) {
        return orderRepository.save(order);
    }

    public OrderLine addProductToOrder(int orderId, int productId, int quantity) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        Product product = productRepository.findById(productId).orElseThrow();

        // Logique métier : Vérifier et mettre à jour le stock
        if (product.getQuantityStock() >= quantity) {
            product.setQuantityStock(product.getQuantityStock() - quantity);
            productRepository.save(product);

            OrderLine line = new OrderLine();
            line.setOrder(order);
            line.setProduct(product);
            line.setQuantity(quantity);
            return orderLineRepository.save(line);
        }
        return null; // Ou lever une exception personnalisée
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(int id) {
        return orderRepository.findById(id).orElse(null);
    }

    public Order updateStatus(int id, status newStatus) {
        Order order = orderRepository.findById(id).orElse(null);
        if (order != null) {
            order.setStatus(newStatus);
            return orderRepository.save(order);
        }
        return null;
    }

    public List<Order> getOrdersByClient(int clientId) {
        return orderRepository.findByClientId(clientId);
    }

    public long getTotalOrdersCount() {
        return orderRepository.countTotalOrders();
    }

    public Object getTopProduct() {
        return orderRepository.findTopProduct();
    }
}