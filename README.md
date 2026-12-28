# Local Services & Marketplace Platform

A hyper-local modular monolith platform that connects neighborhood communities across three essential domains:
1. **Local Services:** Verified electricians, plumbers, mechanics, tutors, home cleaning, carpenters, and appliance repair specialists.
2. **Neighborhood Marketplace:** Peer-to-peer buy & sell marketplace for pre-owned goods, study materials, tools, and electronics.
3. **Rental Accommodation:** Zero-brokerage student PGs, bachelor rooms, co-living spaces, and independent rental flats.

The platform is designed around 5 distinct user roles:
- `CUSTOMER`: Browse services, book appointments, order products, schedule PG visits.
- `SERVICE_PROVIDER`: List services, set hourly/visit pricing, accept bookings.
- `SELLER`: List products, manage inventory, accept buyer inquiries.
- `PROPERTY_OWNER`: List PG rooms, flats, configure amenities and manage tenant inquiries.
- `ADMIN`: Platform moderation, provider verification, complaints resolution, and system oversight.

---

## 🛠 Technology Stack

### Frontend
- **Framework:** React 19 with JavaScript (ES Modules)
- **Tooling & Bundler:** Vite
- **Routing:** React Router v7 (`react-router-dom`)
- **Icons:** Lucide React
- **Design System:** Responsive CSS3 system using CSS custom properties (variables), Flexbox, CSS Grid, and mobile breakpoints.

### Backend
- **Language:** Java 25 LTS
- **Framework:** Spring Boot 4.2.1
- **Persistence:** Spring Data JPA with Hibernate ORM
- **Security:** Spring Security 7 with BCrypt password hashing & Stateless JWT authentication (`io.jsonwebtoken` 0.12.x)
- **Validation:** Jakarta Bean Validation (`spring-boot-starter-validation`)
- **Build Tool:** Apache Maven with Maven Wrapper (`mvnw` / `mvnw.cmd`)

### Database
- **Primary Production / Dev:** MySQL 8.x
- **In-Memory / Test / Offline Fallback:** H2 Database (enables one-click demo and automated tests without requiring an active MySQL instance)

---

## 📂 Project Structure

```text
LocalServicesMarketplace/
├── backend/                              # Spring Boot REST API
│   ├── .mvn/wrapper/                     # Maven Wrapper distribution
│   ├── mvnw                              # Linux/macOS wrapper script
│   ├── mvnw.cmd                          # Windows PowerShell wrapper script
│   ├── pom.xml                           # Maven dependencies and build plugins
│   ├── .env.example                      # Backend environment variable template
│   └── src/
│       ├── main/
│       │   ├── java/com/localmarket/
│       │   │   ├── LocalMarketApplication.java
│       │   │   ├── common/              # ApiResponse, ErrorResponse, GlobalExceptionHandler, HealthController
│       │   │   ├── config/              # CorsConfig, DataInitializer (seeds demo data)
│       │   │   ├── security/            # SecurityConfig, JwtTokenProvider, JwtAuthenticationFilter, UserDetailsService
│       │   │   ├── user/                # User entity, Role enum, UserRepository, UserService, AuthController, DTOs
│       │   │   ├── service/             # ServiceListing, ServiceCategory, ServiceRepository, ServiceListingService, ServiceController
│       │   │   ├── booking/             # Booking package scaffold
│       │   │   ├── marketplace/         # Marketplace package scaffold
│       │   │   ├── rental/              # Rental accommodation package scaffold
│       │   │   ├── review/              # Review & ratings scaffold
│       │   │   ├── notification/        # In-app notifications scaffold
│       │   │   ├── complaint/           # Grievance handling scaffold
│       │   │   └── admin/               # Administrative verification scaffold
│       │   └── resources/
│       │       ├── application.properties    # Main MySQL configuration
│       │       └── application-h2.properties # In-memory H2 standalone profile
│       └── test/
│           ├── java/com/localmarket/    # SpringBootTest integration and unit tests
│           └── resources/               # Test H2 configuration
├── frontend/                             # React + Vite application
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example                     # Frontend environment template
│   └── src/
│       ├── main.jsx                     # Application bootstrap
│       ├── App.jsx                      # App root with Router and AuthProvider
│       ├── api/                         # apiClient, serviceApi, authApi
│       ├── context/                     # AuthContext (login, register, token persistence)
│       ├── data/                        # sampleData.js (realistic fallback & demo data)
│       ├── components/                  # Navbar, Footer, Hero, ServiceCard, CategoryCard, ProductCard, RentalCard, BookingModal
│       ├── pages/                       # HomePage, ServicesPage, MarketplacePage, RentalsPage, LoginPage, RegisterPage, NotFoundPage
│       └── styles/                      # index.css (custom responsive design system)
├── .gitignore                           # Git ignore for Java, Node, IDEs & Secrets
├── .env.example                         # Root environment template
└── README.md                            # Comprehensive project guide
```

---

## 🚀 Getting Started

### Prerequisites
1. **Java Development Kit (JDK):** Version 25 or higher.
2. **Node.js & npm:** Node.js v18+ (tested with Node v25.9.0 & npm v11.12.1).
3. **MySQL (Optional for initial run):** MySQL 8.x running on port 3306 (or run with H2 profile).

Before building or starting the backend, set `JAVA_HOME` to JDK 25 and ensure `%JAVA_HOME%\bin` (or `$env:JAVA_HOME\bin` in PowerShell) precedes older Java installations on `PATH`.

---

### 1. Running the Frontend (React + Vite)

Open a PowerShell terminal in the project root:

```powershell
# Navigate into the frontend folder
cd D:\LocalServicesMarketplace\frontend

# Install dependencies (only required first time)
npm install

# Start the Vite development server
npm run dev
```

The frontend will start at:
👉 **`http://localhost:5173`**

To test a production build:
```powershell
npm run build
```

---

### 2. Running the Backend (Spring Boot)

Open a separate PowerShell terminal:

```powershell
# Navigate into the backend folder
cd D:\LocalServicesMarketplace\backend
```

#### Option A: Running with Local MySQL Database (Primary Target)
1. Ensure your MySQL Server is installed and running (e.g. `Start-Service MySQL80` or via MySQL Workbench).
2. Create the database and seed initial data using the provided SQL scripts (optional, since Spring Boot can also auto-create):
   ```powershell
   # Using MySQL Command Line Client or Workbench:
   mysql -u root -p < D:\LocalServicesMarketplace\database\schema.sql
   mysql -u root -p < D:\LocalServicesMarketplace\database\sample-data.sql
   ```
3. Set your environment variables in PowerShell and launch (password is only needed if your root user has one):
   ```powershell
   $env:SPRING_DATASOURCE_USERNAME="root"
   $env:SPRING_DATASOURCE_PASSWORD="YOUR_MYSQL_PASSWORD"
   $env:JWT_SECRET=([guid]::NewGuid().ToString() + [guid]::NewGuid().ToString())
   
   .\mvnw.cmd spring-boot:run
   ```
   *(Data Persistence: `spring.jpa.hibernate.ddl-auto=update` is enabled, ensuring existing records, tables, and demo accounts are never deleted across restarts).*

#### Option B: Running with Standalone In-Memory Database (H2 Demonstration Fallback)
Ideal for quick demonstrations, viva presentations, or when MySQL Server is not yet installed:

```powershell
$env:JWT_SECRET=([guid]::NewGuid().ToString() + [guid]::NewGuid().ToString())
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=h2"
```
*(Or set environment variable: `$env:SPRING_PROFILES_ACTIVE="h2"; .\mvnw.cmd spring-boot:run`)*

- H2 Web Console is available at: 👉 **`http://localhost:8080/h2-console`** (JDBC URL: `jdbc:h2:mem:localmarket_db`, User: `sa`, Password: empty).

The backend REST API will be active at:
👉 **`http://localhost:8080/api`**

---

### 3. Running Automated Tests

Run the full suite of Spring Boot and JUnit integration tests:

```powershell
cd D:\LocalServicesMarketplace\backend
.\mvnw.cmd test
```

Tests run automatically against an in-memory database and verify:
- Complete Spring context startup
- `GET /api/health` returns status UP
- `GET /api/services` returns seeded services and category filtering
- `POST /api/auth/register` creates user and issues JWT
- `POST /api/auth/login` verifies BCrypt password and issues JWT
- Role permissions and access controls

---

## 🔑 Demo Accounts (Pre-seeded on Backend Startup)

The application automatically seeds 5 demo accounts (one for each role) for viva presentation:

| Role | Email | Password | Primary Capabilities |
| :--- | :--- | :--- | :--- |
| **CUSTOMER** | `customer@localmarket.com` | `Customer@123` | Book services, buy goods, inquire rentals |
| **SERVICE_PROVIDER** | `provider@localmarket.com` | `Provider@123` | Master Electrician profile, view bookings |
| **SELLER** | `seller@localmarket.com` | `Seller@123` | Ajay Hardware Store, manage product listings |
| **PROPERTY_OWNER** | `owner@localmarket.com` | `Owner@123` | Green Meadows PG Owner, view tenant requests |
| **ADMIN** | `admin@localmarket.com` | `Admin@123` | System oversight & user verification |

*(Note: On the login page, you can click on any role button to automatically fill in these test credentials!)*

---

## 🌐 Verified REST API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Application health, uptime, and module status |
| `GET` | `/api/services` | Public | List service providers (supports `?category=...&query=...&city=...`) |
| `GET` | `/api/services/{id}` | Public | Get specific service provider details |
| `GET` | `/api/services/categories` | Public | List all 8 service categories |
| `POST` | `/api/auth/register` | Public | Register new user with one of the 5 roles |
| `POST` | `/api/auth/login` | Public | Authenticate user, verify BCrypt password, return JWT |
| `GET` | `/api/auth/me` | Authenticated | Retrieve authenticated user's profile |

---

## 📋 Implementation Status & Roadmap

### ✅ Stage 1: Initial Implementation (Completed)
- [x] React + Vite frontend with modular structure and clean custom responsive CSS
- [x] Responsive navigation bar with authentication awareness & sticky layout
- [x] Hero section with multi-domain search (Services / Products / Rentals) and locality selector
- [x] 8 Service category cards (Electricians, Plumbers, Mechanics, Tutors, Cleaning, Carpentry, Appliance, Painters)
- [x] Featured service provider cards with rating, reviews, locality, hourly rate, and booking modal
- [x] Neighborhood marketplace section with product cards, discount badges, and inquiry modal
- [x] Rental accommodation section with PG/Flat cards, room types, rent/deposit, and visit booking
- [x] Separate responsive pages: Home, Services, Marketplace, Rentals, Login, Register, 404
- [x] Distinguishable data source badge (Live Backend API vs Demonstration Sample)
- [x] Spring Boot 4.2.1 backend targeting Java 25 LTS
- [x] Modular architecture: `config`, `security`, `user`, `service`, `booking`, `marketplace`, `rental`, `review`, `notification`, `complaint`, `admin`, `common`
- [x] Public endpoints: `GET /api/health`, `GET /api/services`, `GET /api/services/{id}`, `GET /api/services/categories`
- [x] Basic Spring Security with BCrypt password hashing and stateless JJWT (0.12.x) tokens
- [x] 5 platform roles: `CUSTOMER`, `SERVICE_PROVIDER`, `SELLER`, `PROPERTY_OWNER`, `ADMIN`
- [x] Environment-based MySQL configuration with safe `ddl-auto=update` and offline H2 fallback profile
- [x] Automated test suite verifying health, services, categories, auth registration, and login

### 🔮 Stage 2: Planned Future Extensions
- [ ] Provider dashboard: manage availability slots, update hourly pricing, view incoming service bookings
- [ ] Customer booking lifecycle: status tracking (`REQUESTED` -> `ACCEPTED` -> `IN_PROGRESS` -> `COMPLETED`)
- [ ] Marketplace catalog CRUD: seller photo upload, shopping cart, and order placement
- [ ] Rental listings management: owner add/edit PG rooms and track prospective tenant visit requests
- [ ] Rating & review submission by verified customers after service completion
- [ ] In-app notification center for booking status alerts
- [ ] Customer complaint submission and admin dispute arbitration dashboard
- [ ] Admin verification panel for KYC approval of service providers
