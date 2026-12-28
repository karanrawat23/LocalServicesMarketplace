package com.localmarket.service;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "service_listings", indexes = {
        @Index(name = "idx_service_cat", columnList = "categoryCode"),
        @Index(name = "idx_service_city", columnList = "city")
})
public class ServiceListing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 50)
    private String categoryCode;

    @Column(nullable = false, length = 100)
    private String categoryName;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 100)
    private String locality;

    @Column(nullable = false, length = 80)
    private String city;

    @Column(nullable = false)
    private Double price;

    @Column(length = 30)
    private String priceUnit;

    private Double rating;

    private Integer reviewCount;

    @Column(length = 50)
    private String experience;

    @Column(length = 20)
    private String phone;

    @Column(length = 1000)
    private String description;

    private boolean verified;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public ServiceListing() {
    }

    public ServiceListing(String name, String categoryCode, String categoryName, String title,
                          String locality, String city, Double price, String priceUnit,
                          Double rating, Integer reviewCount, String experience, String phone,
                          String description, boolean verified) {
        this.name = name;
        this.categoryCode = categoryCode;
        this.categoryName = categoryName;
        this.title = title;
        this.locality = locality;
        this.city = city;
        this.price = price;
        this.priceUnit = priceUnit;
        this.rating = rating;
        this.reviewCount = reviewCount;
        this.experience = experience;
        this.phone = phone;
        this.description = description;
        this.verified = verified;
        this.createdAt = LocalDateTime.now();
    }

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
        if (this.rating == null) {
            this.rating = 5.0;
        }
        if (this.reviewCount == null) {
            this.reviewCount = 0;
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategoryCode() {
        return categoryCode;
    }

    public void setCategoryCode(String categoryCode) {
        this.categoryCode = categoryCode;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getLocality() {
        return locality;
    }

    public void setLocality(String locality) {
        this.locality = locality;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getPriceUnit() {
        return priceUnit;
    }

    public void setPriceUnit(String priceUnit) {
        this.priceUnit = priceUnit;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public Integer getReviewCount() {
        return reviewCount;
    }

    public void setReviewCount(Integer reviewCount) {
        this.reviewCount = reviewCount;
    }

    public String getExperience() {
        return experience;
    }

    public void setExperience(String experience) {
        this.experience = experience;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isVerified() {
        return verified;
    }

    public void setVerified(boolean verified) {
        this.verified = verified;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
