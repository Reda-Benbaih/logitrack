package com.example.demo.services;

import com.example.demo.DTO.request.OrderLineRequestDTO;
import com.example.demo.DTO.request.OrderRequestDTO;
import com.example.demo.DTO.response.OrderLineResponseDTO;
import com.example.demo.DTO.response.OrderResponseDTO;
import com.example.demo.DTO.response.ProductResponseDTO;
import com.example.demo.mapper.OrderMapper;
import com.example.demo.mapper.ProductMapper;
import com.example.demo.model.*;
import com.example.demo.repositories.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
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
    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private OrderMapper orderMapper;

    @Autowired
    private ProductMapper productMapper;

    public OrderResponseDTO createOrder(OrderRequestDTO request) {
        Client client = clientRepository.findById(request.getClientId())
                .orElseThrow(() -> new RuntimeException("Client non trouvé avec l'id : " + request.getClientId()));

        Order order = new Order();
        order.setClient(client);
        order.setDateCommande(request.getDateCommande() != null ? request.getDateCommande() : LocalDate.now());
        order.setStatus(request.getStatus() != null ? request.getStatus() : Status.EN_ATTENTE);

        Order savedOrder = orderRepository.save(order);
        List<OrderLine> savedLines = new ArrayList<>();

        if (request.getOrderLines() != null && !request.getOrderLines().isEmpty()) {
            for (OrderLineRequestDTO lineDTO : request.getOrderLines()) {
                Product product = productRepository.findById(lineDTO.getProductId())
                        .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id : " + lineDTO.getProductId()));

                if (product.getQuantityStock() < lineDTO.getQuantity()) {
                    throw new RuntimeException("Stock insuffisant pour le produit: " + product.getName() 
                            + " (Disponible: " + product.getQuantityStock() + ")");
                }

                product.setQuantityStock(product.getQuantityStock() - lineDTO.getQuantity());
                productRepository.save(product);

                OrderLine line = new OrderLine();
                line.setOrder(savedOrder);
                line.setProduct(product);
                line.setQuantity(lineDTO.getQuantity());

                savedLines.add(orderLineRepository.save(line));
            }
        }
        savedOrder.setOrderLines(savedLines);
        return orderMapper.toDTO(savedOrder);
    }

    public OrderLineResponseDTO addProductToOrder(int orderId, int productId, int quantity) {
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

            OrderLine savedLine = orderLineRepository.save(line);
            return orderMapper.toDTO(savedLine);
        } else {
            throw new RuntimeException("Stock insuffisant pour le produit: " + product.getName());
        }
    }

    public Page<OrderResponseDTO> getAllOrders(Pageable pageable) {
        return orderRepository.findAll(pageable).map(orderMapper::toDTO);
    }

    public OrderResponseDTO getOrderById(int id) {
        return orderRepository.findById(id)
                .map(orderMapper::toDTO)
                .orElse(null);
    }

    public OrderResponseDTO updateStatus(int id, Status newStatus) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée avec l'id : " + id));
        order.setStatus(newStatus);
        Order savedOrder = orderRepository.save(order);
        return orderMapper.toDTO(savedOrder);
    }

    public Page<OrderResponseDTO> getOrdersByClient(int clientId, Pageable pageable) {
        return orderRepository.findByClientId(clientId, pageable).map(orderMapper::toDTO);
    }

    public Page<OrderResponseDTO> getOrdersByStatus(Status status, Pageable pageable) {
        return orderRepository.findByStatus(status, pageable).map(orderMapper::toDTO);
    }

    public long getTotalOrdersCount() {
        return orderRepository.countTotalOrders();
    }

    public ProductResponseDTO getTopProduct() {
        List<Product> topProducts = orderRepository.findTopProducts(PageRequest.of(0, 1));
        return topProducts.isEmpty() ? null : productMapper.toDTO(topProducts.get(0));
    }
}