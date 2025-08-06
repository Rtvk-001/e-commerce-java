package com.vexo.ecommerce.repository;

import com.vexo.ecommerce.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends MongoRepository<Product, String> {
    
    Page<Product> findByActiveTrue(Pageable pageable);
    
    Page<Product> findByCategoryAndActiveTrue(String category, Pageable pageable);
    
    Page<Product> findByFeaturedTrueAndActiveTrue(Pageable pageable);
    
    @Query("{'$and': [{'active': true}, {'$or': [{'name': {$regex: ?0, $options: 'i'}}, {'description': {$regex: ?0, $options: 'i'}}, {'tags': {$regex: ?0, $options: 'i'}}]}]}")
    Page<Product> searchProducts(String searchTerm, Pageable pageable);
    
    @Query("{'$and': [{'active': true}, {'price': {$gte: ?0, $lte: ?1}}]}")
    Page<Product> findByPriceRange(double minPrice, double maxPrice, Pageable pageable);
    
    List<Product> findByBrandAndActiveTrue(String brand);
    
    @Query("{'$and': [{'active': true}, {'stockQuantity': {$gt: 0}}]}")
    Page<Product> findAvailableProducts(Pageable pageable);
} 