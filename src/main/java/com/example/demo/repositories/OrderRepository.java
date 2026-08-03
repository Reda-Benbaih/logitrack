package com.example.demo.repositories;

import com.example.demo.entities.Order;
import com.example.demo.entities.Product;
import com.example.demo.entities.Status;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {

    Page<Order> findByClientId(int clientId, Pageable pageable);

    Page<Order> findByStatus(Status status, Pageable pageable);

    List<Order> findByClientId(int clientId);

    @Query("SELECT COUNT(o) FROM Order o")
    long countTotalOrders();

    long countByStatus(Status status);

    @Query("SELECT ol.product FROM OrderLine ol GROUP BY ol.product ORDER BY SUM(ol.quantity) DESC")
    List<Product> findTopProducts(Pageable pageable);
}