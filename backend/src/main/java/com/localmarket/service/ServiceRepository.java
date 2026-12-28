package com.localmarket.service;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServiceRepository extends JpaRepository<ServiceListing, Long> {

    List<ServiceListing> findByCategoryCodeIgnoreCase(String categoryCode);

    boolean existsByTitle(String title);

    @Query("SELECT s.categoryCode, COUNT(s) FROM ServiceListing s GROUP BY s.categoryCode")
    List<Object[]> countServicesByCategory();

    @Query("SELECT s FROM ServiceListing s WHERE " +
            "(:category IS NULL OR :category = '' OR LOWER(s.categoryCode) = LOWER(:category) OR LOWER(s.categoryName) = LOWER(:category)) AND " +
            "(:city IS NULL OR :city = '' OR LOWER(s.locality) LIKE LOWER(CONCAT('%', :city, '%')) OR LOWER(s.city) LIKE LOWER(CONCAT('%', :city, '%'))) AND " +
            "(:query IS NULL OR :query = '' OR LOWER(s.name) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(s.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(s.categoryName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(s.description) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<ServiceListing> searchServices(
            @Param("category") String category,
            @Param("query") String query,
            @Param("city") String city
    );
}
