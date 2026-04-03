package com.example.demo.controllers;

import com.example.demo.services.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/statistics")
@RequiredArgsConstructor
public class StatisticsController {
    private final OrderService orderService;

    @GetMapping("/top-product")
    public Object getTopProduct() {
        return orderService.getTopProduct();
    }
}