-- =============================================================================
-- Local Services & Marketplace Platform - Database Schema
-- Database: localmarket_db
-- Dialect: MySQL 8.0+
-- Target Platform: Spring Boot 3.3.4 (Hibernate 6) + React Vite
-- =============================================================================

CREATE DATABASE IF NOT EXISTS localmarket_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE localmarket_db;

-- -----------------------------------------------------------------------------
-- 1. Table: users
-- Represents authenticated platform users across all 5 system roles:
-- CUSTOMER, SERVICE_PROVIDER, SELLER, PROPERTY_OWNER, ADMIN
-- Corresponds to Java Entity: com.localmarket.user.User
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) DEFAULT NULL,
    role VARCHAR(30) NOT NULL,
    locality VARCHAR(100) DEFAULT NULL,
    city VARCHAR(80) DEFAULT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT uk_users_email UNIQUE (email),
    INDEX idx_user_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 2. Table: service_categories
-- Master category definitions for local service professionals
-- Corresponds to Java Entity: com.localmarket.service.ServiceCategory
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS service_categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50) DEFAULT NULL,
    description VARCHAR(255) DEFAULT NULL,
    CONSTRAINT uk_service_cat_code UNIQUE (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 3. Table: service_listings
-- Service provider profiles, pricing, ratings, and localized contact details
-- Corresponds to Java Entity: com.localmarket.service.ServiceListing
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS service_listings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_code VARCHAR(50) NOT NULL,
    category_name VARCHAR(100) NOT NULL,
    title VARCHAR(150) NOT NULL,
    locality VARCHAR(100) NOT NULL,
    city VARCHAR(80) NOT NULL,
    price DOUBLE NOT NULL,
    price_unit VARCHAR(30) DEFAULT NULL,
    rating DOUBLE DEFAULT 5.0,
    review_count INT DEFAULT 0,
    experience VARCHAR(50) DEFAULT NULL,
    phone VARCHAR(20) DEFAULT NULL,
    description VARCHAR(1000) DEFAULT NULL,
    verified BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    INDEX idx_service_cat (category_code),
    INDEX idx_service_city (city),
    CONSTRAINT fk_service_listings_category FOREIGN KEY (category_code)
        REFERENCES service_categories (code)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- PLANNED MODULES (FUTURE PHASES)
-- The following tables represent the planned relational model for upcoming
-- project milestones (Marketplace, Rentals, Bookings). Kept commented to maintain
-- strict parity with existing Spring Boot entities and avoid premature schema bloat.
-- =============================================================================

/*
-- Planned: Marketplace Module (Peer-to-peer product listings)
CREATE TABLE IF NOT EXISTS marketplace_products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    seller_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    locality VARCHAR(100) NOT NULL,
    city VARCHAR(80) NOT NULL,
    condition_state VARCHAR(30) DEFAULT 'USED',
    description TEXT,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT fk_product_seller FOREIGN KEY (seller_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Planned: Rental Accommodation Module (PGs, rooms, and flats)
CREATE TABLE IF NOT EXISTS rental_properties (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    owner_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    property_type VARCHAR(50) NOT NULL,
    monthly_rent DECIMAL(10,2) NOT NULL,
    deposit DECIMAL(10,2) NOT NULL,
    locality VARCHAR(100) NOT NULL,
    city VARCHAR(80) NOT NULL,
    sharing_type VARCHAR(50),
    amenities TEXT,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT fk_rental_owner FOREIGN KEY (owner_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Planned: Service Bookings Module
CREATE TABLE IF NOT EXISTS service_bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    service_id BIGINT NOT NULL,
    booking_date DATE NOT NULL,
    time_slot VARCHAR(50) NOT NULL,
    address TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT fk_booking_customer FOREIGN KEY (customer_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_booking_service FOREIGN KEY (service_id) REFERENCES service_listings (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
*/
