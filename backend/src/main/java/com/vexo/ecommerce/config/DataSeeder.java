package com.vexo.ecommerce.config;

import com.vexo.ecommerce.model.Product;
import com.vexo.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        if (productRepository.count() == 0) {
            seedProducts();
        }
    }

    private void seedProducts() {
        List<Product> products = Arrays.asList(
            // Electronics
            createProduct("iPhone 15 Pro", "Latest iPhone with advanced camera system and A17 Pro chip", 
                         "Electronics", "Apple", new BigDecimal("999.99"), new BigDecimal("1099.99"), 
                         50, "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500", 
                         Arrays.asList("smartphone", "iphone", "apple", "mobile"), true),
            
            createProduct("MacBook Pro M3", "Powerful laptop with M3 chip for professionals", 
                         "Electronics", "Apple", new BigDecimal("1999.99"), new BigDecimal("2199.99"), 
                         30, "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", 
                         Arrays.asList("laptop", "macbook", "apple", "computer"), true),
            
            createProduct("Samsung Galaxy S24", "Premium Android smartphone with AI features", 
                         "Electronics", "Samsung", new BigDecimal("899.99"), new BigDecimal("999.99"), 
                         40, "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500", 
                         Arrays.asList("smartphone", "samsung", "android", "mobile"), true),
            
            createProduct("Sony WH-1000XM5", "Premium noise-cancelling headphones", 
                         "Electronics", "Sony", new BigDecimal("349.99"), new BigDecimal("399.99"), 
                         25, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", 
                         Arrays.asList("headphones", "sony", "wireless", "audio"), true),
            
            // Fashion
            createProduct("Nike Air Max 270", "Comfortable running shoes with Air Max technology", 
                         "Fashion", "Nike", new BigDecimal("129.99"), new BigDecimal("149.99"), 
                         100, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", 
                         Arrays.asList("shoes", "nike", "running", "sports"), true),
            
            createProduct("Adidas Ultraboost 22", "Premium running shoes with Boost technology", 
                         "Fashion", "Adidas", new BigDecimal("179.99"), new BigDecimal("199.99"), 
                         80, "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500", 
                         Arrays.asList("shoes", "adidas", "running", "boost"), true),
            
            createProduct("Levi's 501 Original Jeans", "Classic straight-fit jeans", 
                         "Fashion", "Levi's", new BigDecimal("89.99"), new BigDecimal("99.99"), 
                         150, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", 
                         Arrays.asList("jeans", "levis", "denim", "casual"), false),
            
            createProduct("Ray-Ban Aviator", "Classic aviator sunglasses", 
                         "Fashion", "Ray-Ban", new BigDecimal("159.99"), new BigDecimal("179.99"), 
                         60, "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500", 
                         Arrays.asList("sunglasses", "rayban", "aviator", "accessories"), true),
            
            // Home & Garden
            createProduct("Dyson V15 Detect", "Cord-free vacuum with laser technology", 
                         "Home & Garden", "Dyson", new BigDecimal("699.99"), new BigDecimal("799.99"), 
                         20, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500", 
                         Arrays.asList("vacuum", "dyson", "cleaning", "home"), true),
            
            createProduct("Philips Hue Starter Kit", "Smart lighting system with color bulbs", 
                         "Home & Garden", "Philips", new BigDecimal("199.99"), new BigDecimal("249.99"), 
                         35, "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500", 
                         Arrays.asList("lighting", "philips", "smart", "hue"), true),
            
            createProduct("KitchenAid Stand Mixer", "Professional stand mixer for baking", 
                         "Home & Garden", "KitchenAid", new BigDecimal("379.99"), new BigDecimal("429.99"), 
                         15, "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500", 
                         Arrays.asList("mixer", "kitchenaid", "baking", "kitchen"), false),
            
            createProduct("Nespresso Vertuo", "Coffee machine with capsule system", 
                         "Home & Garden", "Nespresso", new BigDecimal("199.99"), new BigDecimal("229.99"), 
                         45, "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500", 
                         Arrays.asList("coffee", "nespresso", "machine", "kitchen"), true),
            
            // Sports & Outdoors
            createProduct("Yeti Tundra 45", "Premium cooler for outdoor adventures", 
                         "Sports & Outdoors", "Yeti", new BigDecimal("299.99"), new BigDecimal("349.99"), 
                         25, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500", 
                         Arrays.asList("cooler", "yeti", "outdoor", "camping"), true),
            
            createProduct("GoPro Hero 11", "Action camera for extreme sports", 
                         "Sports & Outdoors", "GoPro", new BigDecimal("399.99"), new BigDecimal("449.99"), 
                         30, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500", 
                         Arrays.asList("camera", "gopro", "action", "sports"), true),
            
            createProduct("Patagonia Down Jacket", "Warm down jacket for cold weather", 
                         "Sports & Outdoors", "Patagonia", new BigDecimal("229.99"), new BigDecimal("259.99"), 
                         40, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500", 
                         Arrays.asList("jacket", "patagonia", "winter", "outdoor"), false),
            
            createProduct("CamelBak Hydration Pack", "Hydration pack for hiking and running", 
                         "Sports & Outdoors", "CamelBak", new BigDecimal("89.99"), new BigDecimal("99.99"), 
                         55, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500", 
                         Arrays.asList("hydration", "camelbak", "hiking", "sports"), true)
        );

        productRepository.saveAll(products);
        System.out.println("Sample products seeded successfully!");
    }

    private Product createProduct(String name, String description, String category, String brand, 
                                BigDecimal price, BigDecimal originalPrice, Integer stockQuantity, 
                                String mainImage, List<String> tags, boolean featured) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setCategory(category);
        product.setBrand(brand);
        product.setPrice(price);
        product.setOriginalPrice(originalPrice);
        product.setStockQuantity(stockQuantity);
        product.setMainImage(mainImage);
        product.setImages(Arrays.asList(mainImage));
        product.setTags(tags);
        product.setFeatured(featured);
        product.setActive(true);
        product.setRating(4.5);
        product.setReviewCount(25);
        product.setSku(generateSKU(name, brand));
        return product;
    }

    private String generateSKU(String name, String brand) {
        return brand.substring(0, 3).toUpperCase() + "-" + 
               name.replaceAll("\\s+", "").substring(0, Math.min(5, name.length())).toUpperCase() + "-" +
               String.valueOf((int)(Math.random() * 1000));
    }
} 