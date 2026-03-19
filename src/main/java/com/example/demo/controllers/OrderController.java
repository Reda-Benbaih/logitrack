package com.example.demo.controllers;

import com.example.demo.entities.Order;
import com.example.demo.entities.OrderLine;
import com.example.demo.entities.status;
import com.example.demo.services.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @Autowired
    private OrderService orderService;

    @PostMapping
    public Order createOrder(@RequestBody Order order) {
        return orderService.createOrder(order);
    }

    @PostMapping("/{orderId}/products")
    public OrderLine addProductToOrder(
            @PathVariable int orderId,
            @RequestBody Map<String, Integer> payload) {
        // Le payload attend : {"productId": 1, "quantity": 5}
        return orderService.addProductToOrder(
                orderId,
                payload.get("productId"),
                payload.get("quantity")
        );
    }

    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/{id}")
    public Order getOrder(@PathVariable int id) {
        return orderService.getOrderById(id);
    }

    @PutMapping("/{id}/status")
    public Order updateStatus(@PathVariable int id, @RequestBody Map<String, String> payload) {
        status newStatus = status.valueOf(payload.get("status"));
        return orderService.updateStatus(id, newStatus);
    }

    @GetMapping("/client/{clientId}")
    public List<Order> getOrdersByClient(@PathVariable int clientId) {
        return orderService.getOrdersByClient(clientId);
    }

    @GetMapping("/count")
    public long countOrders() {
        return orderService.getTotalOrdersCount();
    }
}