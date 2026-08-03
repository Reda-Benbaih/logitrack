package com.example.demo.services;

import com.example.demo.DTO.request.ProductRequestDTO;
import com.example.demo.DTO.response.ProductResponseDTO;
import com.example.demo.mapper.ProductMapper;
import com.example.demo.model.Product;
import com.example.demo.repositories.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {
    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductMapper productMapper;

    public ProductResponseDTO saveProduct(ProductRequestDTO request) {
        Product product = productMapper.toEntity(request);
        Product savedProduct = productRepository.save(product);
        return productMapper.toDTO(savedProduct);
    }

    public ProductResponseDTO updateProduct(int id, ProductRequestDTO request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id : " + id));
        productMapper.updateEntityFromDTO(request, product);
        Product savedProduct = productRepository.save(product);
        return productMapper.toDTO(savedProduct);
    }

    public Page<ProductResponseDTO> getAllProducts(Pageable pageable) {
        return productRepository.findAll(pageable).map(productMapper::toDTO);
    }

    public ProductResponseDTO getProductById(int id) {
        return productRepository.findById(id)
                .map(productMapper::toDTO)
                .orElse(null);
    }

    public Product getProductEntityById(int id) {
        return productRepository.findById(id).orElse(null);
    }

    public void deleteProduct(int id) {
        productRepository.deleteById(id);
    }

    public Page<ProductResponseDTO> searchProductsByName(String name, Pageable pageable) {
        return productRepository.findByNameContainingIgnoreCase(name, pageable).map(productMapper::toDTO);
    }

    public Page<ProductResponseDTO> getProductsByCategory(String category, Pageable pageable) {
        return productRepository.findByCategoryContainingIgnoreCase(category, pageable).map(productMapper::toDTO);
    }

    public Page<ProductResponseDTO> getProductsByPriceLowerThan(double price, Pageable pageable) {
        return productRepository.findByPriceLessThanEqual(price, pageable).map(productMapper::toDTO);
    }

    public Page<ProductResponseDTO> getProductsByCategoryAndPrice(String category, double maxPrice, Pageable pageable) {
        return productRepository.findByCategoryContainingIgnoreCaseAndPriceLessThanEqual(category, maxPrice, pageable).map(productMapper::toDTO);
    }

    public Page<ProductResponseDTO> getLowStockProducts(Pageable pageable) {
        return productRepository.findLowStockProducts(10, pageable).map(productMapper::toDTO);
    }

    public List<ProductResponseDTO> getLowStockProductsList() {
        return productRepository.findLowStockProductsList(10).stream()
                .map(productMapper::toDTO)
                .toList();
    }
}