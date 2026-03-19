package com.example.demo.controllers;

import com.example.demo.services.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/statistics")
public class StatisticsController {
    @Autowired
    private OrderService orderService;

    @GetMapping("/top-product")
    public Object getTopProduct() {
        return orderService.getTopProduct();
    }
}