package com.example.demo.repositories;

import com.example.demo.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {


    List<Product> findByCategory(String category);

    List<Product> findByPriceLessThan(double price);

    @Query("SELECT p FROM Product p WHERE p.quantityStock < 10")
    List<Product> findLowStockProducts();
}