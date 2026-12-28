-- =============================================================================
-- Local Services & Marketplace Platform - Sample Data Seed Script
-- Database: localmarket_db
-- Dialect: MySQL 8.0+
-- Safe & Idempotent: Can be executed multiple times without generating duplicates.
-- =============================================================================

USE localmarket_db;

-- -----------------------------------------------------------------------------
-- 1. Demo User Accounts (5 Roles)
-- Passwords hashed using Spring Security standard BCrypt (cost factor 10).
-- All demo passwords follow the format: RoleName@123
-- -----------------------------------------------------------------------------
INSERT INTO users (full_name, email, password, phone, role, locality, city, created_at)
VALUES
  ('Rahul Verma', 'customer@localmarket.com', '$2a$10$3/c2ql71lqPKv/NJiW5r1eOt8yPIbeWg9B4x7wTcM1o.gB6aUmaV.', '+91 98765 00001', 'CUSTOMER', 'Koramangala', 'Bengaluru', NOW()),
  ('Ramesh Sharma', 'provider@localmarket.com', '$2a$10$mVQ9WhW86lJ5zNYkDVjY0.Xb0raiJ55o754f1M4pLDruy7mi2IMnC', '+91 98765 43210', 'SERVICE_PROVIDER', 'Indiranagar', 'Bengaluru', NOW()),
  ('Ajay Hardware Store', 'seller@localmarket.com', '$2a$10$LusAUXwwM1WjiHEGXZ2QkeCbehNMS7y3Jbxa1OqxacCE3HZmtiWfy', '+91 98765 00003', 'SELLER', 'HSR Layout', 'Bengaluru', NOW()),
  ('Rajesh Kumar (PG Owner)', 'owner@localmarket.com', '$2a$10$syUa7K9SYl1w4jeBpbzdOu2cJtc6jFoguEM/DZTZ3ldwlNhEE4Ws.', '+91 98440 33221', 'PROPERTY_OWNER', 'Koramangala 4th Block', 'Bengaluru', NOW()),
  ('Platform Administrator', 'admin@localmarket.com', '$2a$10$cH5SdM3ais2kiSr9SQQw1.cVCHXo6yv9YH8tB64y0DN4gqmB.eFj2', '+91 98765 99999', 'ADMIN', 'Central Admin Office', 'Bengaluru', NOW())
ON DUPLICATE KEY UPDATE
  full_name = VALUES(full_name),
  password = VALUES(password),
  phone = VALUES(phone),
  role = VALUES(role),
  locality = VALUES(locality),
  city = VALUES(city);

-- -----------------------------------------------------------------------------
-- 2. Master Service Categories (8 Standard Categories)
-- Categories reflect the platform's service offerings.
-- -----------------------------------------------------------------------------
INSERT INTO service_categories (code, name, icon, description)
VALUES
  ('electrician', 'Electricians', 'Zap', 'Wiring, repairs, appliance installations & emergencies'),
  ('plumber', 'Plumbers', 'Wrench', 'Leak repairs, pipe installations, drainage & taps'),
  ('mechanic', 'Mechanics', 'Car', 'Bike/car servicing, breakdown help & maintenance'),
  ('tutor', 'Tutors', 'GraduationCap', 'School, college, coding, math & language coaching'),
  ('cleaning', 'Home Cleaning', 'Sparkles', 'Deep home cleaning, sofa & kitchen sanitization'),
  ('carpenter', 'Carpentry', 'Hammer', 'Furniture making, repair, hinges & wood polishing'),
  ('appliance', 'Appliance Repair', 'Tv', 'AC, refrigerator, washing machine & microwave care'),
  ('painter', 'Painters', 'Paintbrush', 'Interior/exterior painting & waterproof treatment')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  icon = VALUES(icon),
  description = VALUES(description);

-- -----------------------------------------------------------------------------
-- 3. Seed Service Providers (6 Active Listings matching DataInitializer)
-- Uses WHERE NOT EXISTS to guarantee idempotent inserts without duplicating rows.
-- -----------------------------------------------------------------------------

-- Listing 1: Electrician
INSERT INTO service_listings (name, category_code, category_name, title, locality, city, price, price_unit, rating, review_count, experience, phone, description, verified, created_at)
SELECT 'Ramesh Sharma', 'electrician', 'Electricians', 'Certified Master Electrician & Wiring Expert',
       'Indiranagar', 'Bengaluru', 299.0, 'per hour', 4.9, 128, '8+ years', '+91 98765 43210',
       'Specializes in residential electrical troubleshooting, short circuits, switchboard replacements, ceiling fan installations, and inverter setups.',
       TRUE, NOW()
WHERE NOT EXISTS (SELECT 1 FROM service_listings WHERE phone = '+91 98765 43210' AND category_code = 'electrician');

-- Listing 2: Tutor
INSERT INTO service_listings (name, category_code, category_name, title, locality, city, price, price_unit, rating, review_count, experience, phone, description, verified, created_at)
SELECT 'Priya Nair', 'tutor', 'Tutors', 'Mathematics, Physics & Python Tutor',
       'Koramangala', 'Bengaluru', 500.0, 'per hour', 5.0, 94, '5+ years', '+91 98450 12345',
       'M.Sc. graduate offering personalized 1-on-1 coaching for 10th-12th standard CBSE/ICSE boards, plus introductory programming for college students.',
       TRUE, NOW()
WHERE NOT EXISTS (SELECT 1 FROM service_listings WHERE phone = '+91 98450 12345' AND category_code = 'tutor');

-- Listing 3: Mechanic
INSERT INTO service_listings (name, category_code, category_name, title, locality, city, price, price_unit, rating, review_count, experience, phone, description, verified, created_at)
SELECT 'Suresh Patil', 'mechanic', 'Mechanics', 'Two-Wheeler & Multi-Brand Car Mechanic',
       'HSR Layout', 'Bengaluru', 350.0, 'base visit', 4.8, 112, '10+ years', '+91 97312 88990',
       'Doorstep bike oil change, brake adjustments, puncture fixing, battery replacement, and car breakdown diagnosis across HSR and nearby sectors.',
       TRUE, NOW()
WHERE NOT EXISTS (SELECT 1 FROM service_listings WHERE phone = '+91 97312 88990' AND category_code = 'mechanic');

-- Listing 4: Plumber
INSERT INTO service_listings (name, category_code, category_name, title, locality, city, price, price_unit, rating, review_count, experience, phone, description, verified, created_at)
SELECT 'Amit Verma', 'plumber', 'Plumbers', 'Sanitary & Plumbing Specialist',
       'Whitefield', 'Bengaluru', 249.0, 'per hour', 4.7, 85, '6+ years', '+91 96112 34567',
       'Expertise in resolving high-pressure leakages, blocked pipelines, bathroom fittings, flush tank overhauls, and RO water filter connections.',
       TRUE, NOW()
WHERE NOT EXISTS (SELECT 1 FROM service_listings WHERE phone = '+91 96112 34567' AND category_code = 'plumber');

-- Listing 5: Home Cleaning
INSERT INTO service_listings (name, category_code, category_name, title, locality, city, price, price_unit, rating, review_count, experience, phone, description, verified, created_at)
SELECT 'Sneha Mukherjee', 'cleaning', 'Home Cleaning', 'Eco-Friendly Deep Home & Kitchen Cleaning',
       'BTM Layout', 'Bengaluru', 799.0, 'per visit', 4.9, 150, '4+ years', '+91 99001 22334',
       'Complete home sanitization using pet-safe, non-toxic products. Includes deep scrub of kitchen counters, chimney degreasing, and bathroom descaling.',
       TRUE, NOW()
WHERE NOT EXISTS (SELECT 1 FROM service_listings WHERE phone = '+91 99001 22334' AND category_code = 'cleaning');

-- Listing 6: Carpentry
INSERT INTO service_listings (name, category_code, category_name, title, locality, city, price, price_unit, rating, review_count, experience, phone, description, verified, created_at)
SELECT 'David Joseph', 'carpenter', 'Carpentry', 'Custom Furniture Making & Wood Restoration',
       'Marathahalli', 'Bengaluru', 400.0, 'per hour', 4.8, 73, '12+ years', '+91 94480 66778',
       'Modular kitchen adjustments, wardrobe latch fixes, bespoke study tables, lock installations, and timber polish with precision finishing.',
       TRUE, NOW()
WHERE NOT EXISTS (SELECT 1 FROM service_listings WHERE phone = '+91 94480 66778' AND category_code = 'carpenter');
