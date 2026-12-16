# FoodFlow

FoodFlow is a food delivery web application built with Spring Boot microservices and a React frontend. Users can create an account, log in, and browse restaurants and their menus.

The project is still in progress.

## Tech stack

| Part | Technologies |
|---|---|
| Backend | Java 21, Spring Boot 3.5, Spring Security, Spring Data JPA, Maven |
| Microservices | Spring Cloud Gateway, Eureka, OpenFeign |
| Frontend | React 19, TypeScript, Redux Toolkit, React Router, Axios, Sass, Vite |
| Database | MySQL |
| Authentication | JWT, BCrypt |

## Architecture

The frontend sends all requests to the API gateway, which checks the JWT token and forwards them to the right service. Each business service has its own database.

```mermaid
flowchart TD
    F[React frontend] --> G[API Gateway]
    G --> U[User management]
    G --> R[Restaurant]
    G --> O[Order]
    G --> P[Payment]
    O -->|menu items| R
    O -->|payment| P
    U --> UDB[(foodflow_user_db)]
    R --> RDB[(foodflow_restaurant_db)]
    O --> ODB[(foodflow_order_db)]
    P --> PDB[(foodflow_payment_db)]
```

| Service | Port | Description |
|---|---|---|
| `discovery-server` | 8761 | Eureka server where services register |
| `api-gateway` | 8080 | Entry point, token check and routing |
| `restaurant-service` | 8081 | Restaurants, menus and search |
| `user-management-service` | 8082 | Registration, login and user data |
| `order-service` | 8083 | Creating and viewing orders |
| `payment-service` | 8084 | Payments for orders |
| `frontend` | 5173 | React application |

## Getting started

### Requirements

- Java 21 or newer
- Node.js 22.13 or newer
- MySQL

### 1. Create the databases

```sql
CREATE DATABASE foodflow_user_db;
CREATE DATABASE foodflow_restaurant_db;
CREATE DATABASE foodflow_order_db;
CREATE DATABASE foodflow_payment_db;
```

The tables are created automatically when the services start.

### 2. Set the environment variables

Create a `backend/.env` file:

```bash
DB_PASSWORD='your_mysql_password'
JWT_SECRET='a_random_string_of_at_least_32_characters'
```

The services connect to MySQL as the `root` user.

### 3. Start the backend

Start `discovery-server` first, then the other services, each in its own terminal:

```bash
cd backend
set -a; source ./.env; set +a
cd discovery-server
sh ./mvnw spring-boot:run
```

Use the same commands for the other services and change only the folder name. Registered services are listed at http://localhost:8761.

### 4. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The application runs at http://localhost:5173.

## API

All requests go through the gateway at `http://localhost:8080`. Every route except registration and login needs an `Authorization: Bearer <token>` header.

| Method | Route | Description |
|---|---|---|
| POST | `/api/users/register` | Create an account |
| POST | `/api/users/login` | Log in and get a token |
| GET | `/api/users/me` | Current user |
| GET | `/api/restaurants` | All restaurants |
| GET | `/api/restaurants/{id}` | Restaurant details |
| GET | `/api/restaurants/{id}/menu` | Restaurant menu |
| POST | `/api/orders` | Create an order |
| GET | `/api/orders/{id}` | Order details |
| GET | `/api/orders/customer/{customerId}` | Orders of one customer |
| GET | `/api/payments/order/{orderId}` | Payments for an order |

## Project status

Done:

- [x] Microservices with Eureka and an API gateway
- [x] Registration and login with JWT
- [x] Restaurant, order and payment services
- [x] Frontend pages for login, registration and restaurants

Planned:

- [ ] Load restaurants and menus from the backend (the frontend uses sample data for now)
- [ ] Cart and orders on the frontend
- [ ] User roles and permissions
- [ ] Reporting service
- [ ] Docker setup

## Author

Tijana Vujinovic
