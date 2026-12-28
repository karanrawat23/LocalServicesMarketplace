<div align="center">

# Local Services Marketplace

### Find trusted local services, discover neighborhood deals, and explore nearby rentals.

An early-stage full-stack marketplace project built with React and Spring Boot.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=20232A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Java](https://img.shields.io/badge/Java-25-ED8B00?logo=openjdk&logoColor=white)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2.1-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)

[Explore the app](#whats-included) · [Run locally](#run-locally) · [API](#backend-api)

</div>

---

## What's included

| Area | Current experience |
| --- | --- |
| **Local services** | Browse and filter service providers by category, search, and city |
| **Marketplace** | Explore sample neighborhood product listings |
| **Rentals** | Browse sample PG and rental accommodation listings |
| **Accounts** | Register, log in, and view the authenticated user's profile |
| **Demo mode** | Frontend sample data keeps browsing available when the API is offline |

The React app includes Home, Services, Marketplace, Rentals, Login, and Register pages. The Spring Boot API currently implements health checks, service listings/categories, and authentication. Marketplace, booking, and rental management APIs are not implemented yet; those screens currently use sample data.

## Tech stack

- **Frontend:** React 19, React Router, Vite, Lucide
- **Backend:** Java 25, Spring Boot 4.2.1, Spring Security, Spring Data JPA, JWT
- **Database:** MySQL 8 for local development; H2 for automated tests

## Run locally

### Prerequisites

- JDK 25
- Node.js 20.19+ or 22.12+, and npm
- MySQL 8 (for the backend)

### 1. Start the frontend

From the repository root, open a terminal:

```powershell
Set-Location .\frontend
npm ci
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`). The frontend reads `VITE_API_BASE_URL`; its default is `http://localhost:8080/api`. See [`frontend/.env.example`](frontend/.env.example).

### 2. Start the backend

In a second terminal, from the repository root:

```powershell
Set-Location .\backend
$env:SPRING_DATASOURCE_USERNAME = "root"
$env:SPRING_DATASOURCE_PASSWORD = "your-mysql-password"
$env:JWT_SECRET = [guid]::NewGuid().ToString() + [guid]::NewGuid().ToString()
.\mvnw.cmd spring-boot:run
```

The default datasource URL connects to `localhost:3306` and creates the `localmarket_db` database if needed. The application seeds local demo users, service categories, and service listings on first startup. For other configuration options, see [`.env.example`](.env.example) and [`backend/src/main/resources/application.properties`](backend/src/main/resources/application.properties).

> Use a fresh `JWT_SECRET` and non-demo credentials outside local development. Do not commit real `.env` files or production secrets.

### 3. Run backend tests

From the `backend` directory:

```powershell
.\mvnw.cmd test
```

Tests use an in-memory H2 database and do not require a running MySQL server.

## Backend API

Base URL: `http://localhost:8080/api`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | API health status |
| `GET` | `/services` | Public | List services; optional `category`, `query`, and `city` filters |
| `GET` | `/services/{id}` | Public | Get one service listing |
| `GET` | `/services/categories` | Public | List service categories |
| `POST` | `/auth/register` | Public | Create an account |
| `POST` | `/auth/login` | Public | Sign in and receive a JWT |
| `GET` | `/auth/me` | Authenticated | Get the current user's profile |

## Project structure

```text
backend/     Spring Boot API, configuration, and tests
database/    MySQL schema and sample SQL
frontend/    React + Vite application
README.md    Project overview and setup guide
```

## Roadmap

- Provider dashboards and service booking lifecycle
- Marketplace listing management and orders
- Rental listing management and visit requests
- Reviews, notifications, complaints, and admin tools

## Contributing

Issues and pull requests are welcome. For changes, include a short description and the checks you ran.
