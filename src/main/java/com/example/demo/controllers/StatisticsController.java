package com.example.demo.controllers;

import com.example.demo.DTO.DashboardStats;
import com.example.demo.entities.Product;
import com.example.demo.services.OrderService;
import com.example.demo.services.StatisticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/statistics")
public class StatisticsController {

    @Autowired
    private StatisticsService statisticsService;

    @Autowired
    private OrderService orderService;

    @GetMapping
    public ResponseEntity<DashboardStats> getDashboardStats() {
        return ResponseEntity.ok(statisticsService.getDashboardStats());
    }

    @GetMapping("/top-product")
    public ResponseEntity<Product> getTopProduct() {
        return ResponseEntity.ok(orderService.getTopProduct());
    }
}