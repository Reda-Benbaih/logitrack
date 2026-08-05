# LogiTrack Project Analysis Report

This report provides a business and technical analysis of the **LogiTrack** backend application. The conclusions are derived directly from the code implementation in `C:\Users\appie\Documents\myjava\projects\logitrack`.

---

## 1. Project Purpose

### What is LogiTrack?
**LogiTrack** is an order fulfillment and inventory tracking system. It enables organizations to register clients, manage product catalogs (inventory levels and pricing), log customer orders, track individual order items, adjust warehouse stock dynamically, and view analytical performance statistics.

### Problem Solved
- **Stock Discrepancies:** Automatically checks inventory availability on order creations and decrements warehouse stock in real time, preventing overselling.
- **Order Tracking:** Organizes order lifecycles through status tracking (`EN_ATTENTE`, `EXPIREE`, `LIVREE`).
- **Inventory Management:** Identifies low-stock products (`quantityStock < 10`) to prompt timely restocking.
- **Operational Overviews:** Consolidates analytics (total orders, client distributions, recent activities, best-selling products) into a single statistics endpoint.

### Expected Organizations
- Small-to-medium retail warehouses.
- E-commerce operations and fulfillment centers.
- Wholesalers and product distributors.

### Expected Users
- **Administrators:** Handle user provisioning, roles, database maintenance, and security.
- **Managers:** Coordinate product listings, client profiles, sales ordering, and operations.
- **Agents:** Pack items, dispatch logistics, update order statuses, and execute daily warehouse tasks.

---

## 2. User Roles

The roles are defined in [Role.java](../src/main/java/com/example/demo/model/Role.java):

### ADMIN
* **Permissions:** Full system access. Administers all entities (`User`, `Client`, `Product`, `Order`, `OrderLine`) and views dashboard statistics.
* **Responsibilities:** Managing user accounts (creation, deletion, role changes) and ensuring system integrity.
* **Expected Workflow:** Logs in, reviews user list, creates manager/agent accounts, views metrics, and makes structural modifications.

### MANAGER
* **Permissions:** Manage clients, products, and orders. View statistics and query inventory stock levels. (No access to user account management).
* **Responsibilities:** Onboarding clients, catalog listings, restocking inventory, creating orders, and overseeing operations.
* **Expected Workflow:** Creates new client accounts, updates product pricing/inventory, creates customer orders, reviews low-stock warnings, and updates order states.

### AGENT
* **Permissions:** Read-only access to clients, products, and order lists. Permitted to update order statuses (e.g. marking an order as `LIVREE` upon shipping).
* **Responsibilities:** Picking, packing, dispatching orders, and executing daily warehouse actions.
* **Expected Workflow:** Logs in, views pending orders, picks products from shelves, packs orders, updates the order status to `EXPIREE` or `LIVREE`, and verifies details.

---

## 3. Main Features

Based on classes in `com.example.demo.services` and `com.example.demo.controllers`:

### User Authentication & Token Signing
* **What it does:** Registers and authenticates users via email and password, returning signed JWT tokens.
* **Why it exists:** Secures endpoints and enables role-based path guarding.
* **Endpoints:** 
  - `POST /api/auth/register` (receives `RegisterRequest`, returns `AuthResponse`)
  - `POST /api/auth/login` (receives `LoginRequest`, returns `AuthResponse`)
* **Classes:** [AuthController.java](../src/main/java/com/example/demo/controllers/AuthController.java), [UserService.java](../src/main/java/com/example/demo/services/UserService.java), [JwtService.java](../src/main/java/com/example/demo/services/JwtService.java).

### Client Management
* **What it does:** Manages client metadata (name, email, phone, city).
* **Why it exists:** Records client history for order linking.
* **Endpoints:**
  - `GET /api/clients` (paginated, sorted, optionally filtered by `name`)
  - `GET /api/clients/{id}`
  - `POST /api/clients` (receives `ClientRequestDTO`)
  - `PUT /api/clients/{id}` (receives `ClientRequestDTO`)
  - `DELETE /api/clients/{id}`
* **Classes:** [ClientController.java](../src/main/java/com/example/demo/controllers/ClientController.java), [ClientService.java](../src/main/java/com/example/demo/services/ClientService.java).

### Product & Stock Catalog
* **What it does:** Tracks catalog products, categories, pricing, and stock levels.
* **Why it exists:** Feeds ordering and provides alerts for low-stock restock operations.
* **Endpoints:**
  - `GET /api/products` (paginated, sorted, optionally filtered by `name`, `category`, `maxPrice`, or `lowStock`)
  - `GET /api/products/{id}`
  - `POST /api/products` (receives `ProductRequestDTO`)
  - `PUT /api/products/{id}` (receives `ProductRequestDTO`)
  - `DELETE /api/products/{id}`
* **Classes:** [ProductController.java](../src/main/java/com/example/demo/controllers/ProductController.java), [ProductService.java](../src/main/java/com/example/demo/services/ProductService.java).

### Sales Ordering & Inventory Validation
* **What it does:** Registers customer orders containing nested items (`orderLines`). Validates that the product stock is sufficient; if so, decrements the database inventory; if not, throws validation errors.
* **Why it exists:** Automates sales entries, ensures stock accuracy, and prevents double-selling.
* **Endpoints:**
  - `POST /api/orders` (receives `OrderRequestDTO` with list of order lines)
  - `POST /api/orders/{orderId}/products` (adds a single product line item)
  - `GET /api/orders` (paginated, sorted, optionally filtered by `clientId` or `status`)
  - `GET /api/orders/{id}`
  - `PUT /api/orders/{id}/status` (updates status: `EN_ATTENTE`, `EXPIREE`, `LIVREE`)
* **Classes:** [OrderController.java](../src/main/java/com/example/demo/controllers/OrderController.java), [OrderService.java](../src/main/java/com/example/demo/services/OrderService.java).

### Dashboard Analytics
* **What it does:** Computes total counts (clients, products, orders), status breakdowns, low-stock warnings, top products, and recent orders.
* **Why it exists:** Provides operations managers with a quick overview of operations.
* **Endpoints:**
  - `GET /api/statistics` (returns `DashboardStats` DTO)
  - `GET /api/statistics/top-product`
* **Classes:** [StatisticsController.java](../src/main/java/com/example/demo/controllers/StatisticsController.java), [StatisticsService.java](../src/main/java/com/example/demo/services/StatisticsService.java).

---

## 4. Typical User Journey

### Operational Agent Journey Flow
```text
User (Agent)
     ↓
Login (/api/auth/login)
     ↓ [Validates credentials & returns JWT]
Dashboard (/api/statistics)
     ↓ [Agent reviews pending orders & low stock indicators]
Select Order (GET /api/orders?status=EN_ATTENTE)
     ↓ [Agent picks order and gathers products from shelves]
Fulfill Order (PUT /api/orders/{id}/status -> "EXPIREE" or "LIVREE")
     ↓ [Order updated in DB; dispatch complete]
Result (Stock adjusted; delivery dispatched)
```

---

## 5. Database Analysis

Defined in the migration script [V1__init.sql](../src/main/resources/db/migration/V1__init.sql):

### Tables & Entities

#### 1. `users` (Entity: `User`)
- **Purpose:** Stores user profiles and credentials.
- **Business Meaning:** Represents the system users (Admins, Managers, Agents).
- **Key Fields:** `id` (PK), `nom`, `prenom`, `email` (Unique), `password`, `role`.

#### 2. `clients` (Entity: `Client`)
- **Purpose:** Stores clients and buyers.
- **Business Meaning:** Represents the purchasers who place orders.
- **Key Fields:** `id` (PK), `name`, `email`, `phone`, `city`.

#### 3. `products` (Entity: `Product`)
- **Purpose:** Tracks warehouse inventory catalog.
- **Business Meaning:** Represents the items stocked in the warehouse.
- **Key Fields:** `id` (PK), `name`, `category`, `price`, `quantity_stock`.

#### 4. `orders` (Entity: `Order`)
- **Purpose:** Stores customer transactions.
- **Business Meaning:** Represents a customer purchase containing transaction metadata.
- **Key Fields:** `id` (PK), `date_commande`, `status` (`EN_ATTENTE`, `EXPIREE`, `LIVREE`), `client_id` (FK).

#### 5. `orderLignes` (Entity: `OrderLine`)
- **Purpose:** Linking table representing items in an order.
- **Business Meaning:** A line item of an order specifying which product and how much of it was ordered.
- **Key Fields:** `id` (PK), `quantity`, `order_id` (FK), `product_id` (FK).

### Entity Relationship Diagram (ERD) Summary
```text
  +------------------+
  |      users       |
  +------------------+
  
  +------------------+             +------------------+
  |     clients      |  (1)---(0..*)|      orders      |
  +------------------+             +------------------+
                                             | (1)
                                             |
                                             | (0..*)
  +------------------+             +------------------+
  |     products     |  (1)---(0..*)|   orderLignes    |
  +------------------+             +------------------+
```

*Note: The `users` table stands alone and does not have any database relations to orders or clients.*

---

## 6. API Analysis

Endpoints grouped by business feature:

### 1. Security & Authentication
- `POST /api/auth/register` - Registers a new user, hashes the password, and returns a JWT.
- `POST /api/auth/login` - Verifies email/password and returns a JWT + role.

### 2. User Administration (Admin Only)
- `GET /api/users` - Paginated lists of all system users.
- `GET /api/users/{id}` - Details of a specific user.
- `POST /api/users` - Creates a new user profile.
- `PUT /api/users/{id}` - Updates a user's details.
- `DELETE /api/users/{id}` - Deletes a user profile.

### 3. Client Directory
- `GET /api/clients` - Paginated lists of clients, support filtering by name.
- `GET /api/clients/{id}` - Fetches detailed client record.
- `POST /api/clients` - Registers a new client.
- `PUT /api/clients/{id}` - Modifies client info.
- `DELETE /api/clients/{id}` - Deletes client profile.

### 4. Product Catalog
- `GET /api/products` - Paginated listings of products. Supports filters for category, maximum price, name search, and low-stock.
- `GET /api/products/{id}` - Details of a product.
- `POST /api/products` - Adds a new product.
- `PUT /api/products/{id}` - Modifies a product details/stock.
- `DELETE /api/products/{id}` - Deletes a product catalog entry.

### 5. Fulfillment & Ordering
- `POST /api/orders` - Initiates a customer order. Checks stock level for all nested lines, decrements inventory, and records order.
- `POST /api/orders/{orderId}/products` - Adds a new line item to an existing order (triggers stock decrement).
- `GET /api/orders` - Paginated lists of orders. Supports filters for client ID and order status.
- `GET /api/orders/{id}` - Retrieves order and its lines.
- `PUT /api/orders/{id}/status` - Updates an order status (e.g. marking as `LIVREE` or `EXPIREE`).

### 6. Warehouse Analytics
- `GET /api/statistics` - Consolidated KPIs (totals, status count, low stock list, top product, recent orders).
- `GET /api/statistics/top-product` - Fetches the product with the highest sum of quantities ordered.

---

## 7. Business Workflow

This represents the actual real-world workflow enforced by the codebase:

```text
    Manager registers Clients & catalog Products
                         ↓
    Manager creates customer Order (/api/orders)
                         ↓
  System validates inventory levels for order lines
                         ↓
   [If stock is valid, decrement product stock in DB]
                         ↓
      Order saved in EN_ATTENTE (Pending) status
                         ↓
 Agent reviews low stock warnings & picks order items
                         ↓
 Agent packs order & dispatches shipment ("EXPIREE")
                         ↓
Agent confirms client received delivery ("LIVREE")
```

---

## 8. Missing Pieces & Security Concerns

- **Bypassed Security Firewall:** The [TemporarySecurityConfig.java](../src/main/java/com/example/demo/config/TemporarySecurityConfig.java) permits all traffic to `/api/**`. Spring Security is currently inactive. You must implement your custom `JwtAuthenticationFilter` and secure paths based on roles (`ADMIN`, `MANAGER`, `AGENT`) inside `Security/`.
- **Order Audit Trail:** There is no database link between `users` and `orders`. We cannot track which Agent updated an order status or which Manager created an order.
- **Logistics details:** The `Order` table lacks address details, delivery date, shipping provider, or shipping costs.
- **Status Enum Name:** The status enum uses `EXPIREE` (expired) instead of `EXPEDIEE` (shipped). If `EXPIREE` represents cancelled/expired orders, there is no state for orders in transit (shipped).

---

## 9. Frontend Requirements

To connect to this backend, the future React client will need:

### Required Pages
- **Login/Register:** Handles auth queries and stores the returned JWT.
- **Dashboard:** Displays KPI statistics, recent orders, and warning alerts for low-stock products.
- **Clients Listing & Form:** Displays client directory, paginated listings, name search, and modal creation/modification forms.
- **Products Catalog & Form:** Catalogs products, supports category/price filters, warns on low-stock items, and supports adding/modifying items.
- **Order Creation & Details:** Interactively constructs an order (selecting a client and dynamically adding product line items), checks stock in real time, and prints invoices.
- **User Management (Admin Only):** Listing, creating, updating, and deleting system users.

### Required Actions
- **Axios Interceptors:** An interceptor that reads the JWT from local storage and adds it to the HTTP headers of all API requests automatically, redirecting to `/login` in case of 401 errors.
- **Role Guards:** Disables buttons (e.g. deleting products or editing users) or blocks routing to pages based on the user's role.

---

## 10. Executive Summary

### Onboarding Guide for a New Developer
> Welcome to the LogiTrack development team!
>
> **LogiTrack** is a backend service for tracking warehouse stock levels and fulfilling customer orders. It uses **Spring Boot 3.2.5** and **Java 21**, saving records to a **MySQL** database.
>
> The project structure is split into five layers:
> - `model` holds the entities (our database tables).
> - `repositories` handles database transactions using JPA.
> - `mapper` contains MapStruct mapper interfaces that translate entities to DTOs.
> - `services` enforces business validations (such as checking stock levels or hashing passwords).
> - `controllers` exposes endpoints.
>
> **Flyway** manages database migrations. On startup, Flyway reads the migration SQL files under `src/main/resources/db/migration` to create your database schema.
>
> **Your Next Task:**
> We have added a temporary configuration that permits all endpoints so you can test them without authentication. Your primary task is to implement the security logic inside the `Security` package to protect these endpoints based on user roles (`ADMIN`, `MANAGER`, `AGENT`) using the `JwtService` and `UserRepository`.
