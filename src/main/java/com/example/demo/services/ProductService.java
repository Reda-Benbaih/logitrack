package com.example.demo.services;

import com.example.demo.entities.Product;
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

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public Product updateProduct(int id, Product productDetails) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id : " + id));
        product.setName(productDetails.getName());
        product.setCategory(productDetails.getCategory());
        product.setPrice(productDetails.getPrice());
        product.setQuantityStock(productDetails.getQuantityStock());
        return productRepository.save(product);
    }

    public List<Product> getAllProductsList() {
        return productRepository.findAll();
    }

    public Page<Product> getAllProducts(Pageable pageable) {
        return productRepository.findAll(pageable);
    }

    public Product getProductById(int id) {
        return productRepository.findById(id).orElse(null);
    }

    public void deleteProduct(int id) {
        productRepository.deleteById(id);
    }

    public Page<Product> searchProductsByName(String name, Pageable pageable) {
        return productRepository.findByNameContainingIgnoreCase(name, pageable);
    }

    public Page<Product> getProductsByCategory(String category, Pageable pageable) {
        return productRepository.findByCategoryContainingIgnoreCase(category, pageable);
    }

    public Page<Product> getProductsByPriceLowerThan(double price, Pageable pageable) {
        return productRepository.findByPriceLessThanEqual(price, pageable);
    }

    public Page<Product> getProductsByCategoryAndPrice(String category, double maxPrice, Pageable pageable) {
        return productRepository.findByCategoryContainingIgnoreCaseAndPriceLessThanEqual(category, maxPrice, pageable);
    }

    public Page<Product> getLowStockProducts(Pageable pageable) {
        return productRepository.findLowStockProducts(10, pageable);
    }

    public List<Product> getLowStockProductsList() {
        return productRepository.findLowStockProductsList(10);
    }
}