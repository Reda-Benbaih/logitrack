package com.example.demo.repositories;

import com.example.demo.entities.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {

    // Derived Query : Rechercher les commandes d’un client par son ID
    List<Order> findByClientId(int clientId);

    // @Query : Nombre total de commandes
    @Query("SELECT COUNT(o) FROM Order o")
    long countTotalOrders();

    // @Query : Produit le plus commandé (en sommant les quantités dans orderLine)
    @Query("SELECT ol.product FROM orderLine ol GROUP BY ol.product ORDER BY SUM(ol.quantity) DESC LIMIT 1")
    Object findTopProduct();
}