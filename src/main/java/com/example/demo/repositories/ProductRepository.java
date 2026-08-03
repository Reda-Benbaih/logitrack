package com.example.demo.repositories;

import com.example.demo.entities.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {

    Page<Product> findByNameContainingIgnoreCase(String name, Pageable pageable);

    Page<Product> findByCategoryContainingIgnoreCase(String category, Pageable pageable);

    Page<Product> findByPriceLessThanEqual(double price, Pageable pageable);

    Page<Product> findByCategoryContainingIgnoreCaseAndPriceLessThanEqual(String category, double price, Pageable pageable);

    @Query("SELECT p FROM Product p WHERE p.quantityStock < :threshold")
    Page<Product> findLowStockProducts(@Param("threshold") int threshold, Pageable pageable);

    @Query("SELECT p FROM Product p WHERE p.quantityStock < :threshold")
    List<Product> findLowStockProductsList(@Param("threshold") int threshold);
}