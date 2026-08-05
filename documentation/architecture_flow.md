# LogiTrack Backend Architecture & Conceptual Guide

This guide explains the conceptual design, package structure, and step-by-step request flows implemented in the LogiTrack backend application.

---

## Architectural Illustration

Below is the conceptual illustration representing how data moves through the layers of the Spring Boot application (Controller -> DTO Mapper -> Service -> Repository -> Database):

![Backend Flow Diagram](./backend_flow_diagram.jpg)

---

## 1. Conceptual Design & Decisions (Explication de la Conception)

To build a secure, robust, and maintainable API, the backend is organized into five isolated layers. Each layer has a specific responsibility:

### Layered Architecture
1. **Model Layer (`com.example.demo.model`):** Contains the core domain entities (`User`, `Client`, `Product`, `Order`, `OrderLine`) and Enums (`Role`, `Status`). These represent your database tables and relationships.
2. **Repository Layer (`com.example.demo.repositories`):** Directly interfaces with the MySQL database using Spring Data JPA. It abstracts SQL queries and manages operations (like saving entities, counting items, or finding items by criteria).
3. **Mapper Layer (`com.example.demo.mapper`):** Automatically maps objects between your Database Entities and DTOs using **MapStruct**.
4. **Service Layer (`com.example.demo.services`):** The core business engine. It controls transactions, validates stock availability, encodes passwords using BCrypt, and implements mapping conversions.
5. **Controller Layer (`com.example.demo.controllers`):** Exposes REST API endpoints. It validates request parameters, handles paging/sorting, catches exceptions globally, and returns JSON payloads.

### The Role of DTOs (Data Transfer Objects)
To prevent internal database structures from leaking to the frontend, DTOs are split into separate subpackages:
* **Request DTOs (`DTO/request`):** Define the exact payload required from the client for write operations (e.g., `RegisterRequest`, `ClientRequestDTO`). They are validated at the controller entry point using Java Validation API constraints (`@NotBlank`, `@Email`, `@Min`, `@NotNull`).
* **Response DTOs (`DTO/response`):** Define the structure returned to the client (e.g., `UserResponse`, `ClientResponseDTO`, `AuthResponse`). This prevents exposing sensitive data (such as user password hashes) or creating infinite circular serialization loops (which often happen when serializing nested bidirectional JPA relationships like `Client <-> Order`).

### Why MapStruct?
Manually mapping entities to DTOs (using constructors or setters) is tedious, repetitive, and error-prone. 
* **MapStruct** generates fast, type-safe mapping implementations at compile time. 
* By configuring `unmappedTargetPolicy = ReportingPolicy.IGNORE`, MapStruct operates warning-free, automatically handling complex associations (e.g. nested lists in orders or mapping between matching fields) without performance overhead.

---

## 2. Authentication Flows (Detailed Text Explanations)

### Registration Flow (POST `/api/auth/register`)
This flow allows a user to register an account, validates input parameters, hashes the password, and returns a signed token.

1. **Client Submission:** The client sends an HTTP `POST` request to `/api/auth/register` with a JSON payload containing the user's name, firstname, unique email, plain password, and role.
2. **Controller Validation:** `AuthController` receives this data mapped to a `RegisterRequest` object. The `@Valid` annotation checks that the email format is correct and fields are not blank.
3. **Uniqueness Check:** The controller checks if the email is already registered by calling `userService.existsByEmail(email)`. If it is registered, the controller aborts and returns an HTTP `400 Bad Request` status with a descriptive error message.
4. **Entity Mapping:** If the email is unique, `AuthController` invokes `userService.saveUser(request)`. The service calls `UserMapper` to convert the `RegisterRequest` DTO into a raw `User` entity.
5. **Password Encryption:** The service uses a local `BCryptPasswordEncoder` to hash the user's plain text password. The hashed password replaces the plain password in the `User` entity.
6. **Database Persistence:** The service saves the `User` record by calling `userRepository.save(user)`.
7. **Response Mapping:** The saved database entity (now containing its auto-generated `id`) is converted into a `UserResponse` DTO via `UserMapper` and returned to the controller.
8. **Token Generation:** The controller calls `jwtService.generateToken(savedUser)`. The utility signs a secure JWT string containing user metadata (email, role, ID, name) using HMAC-SHA256 and a secret key.
9. **Final Response:** The controller packages the JWT string, the `UserResponse` DTO, and the user's role into an `AuthResponse` DTO. It returns it with an HTTP `201 Created` status code.

---

### Login Flow (POST `/api/auth/login`)
This flow verifies user credentials and returns a JWT token for access to secured endpoints.

1. **Client Submission:** The client sends an HTTP `POST` request to `/api/auth/login` containing the user's email and password.
2. **User Fetching:** `AuthController` receives the payload as a `LoginRequest`. It calls `userService.getUserEntityByEmail(email)`. The service queries the database via `UserRepository`.
3. **Validation & Password Matching:**
   * If the user is not found, the controller aborts and returns HTTP `401 Unauthorized`.
   * If the user is found, the controller calls `userService.checkPassword(rawPassword, encodedPassword)`. This method invokes BCrypt's matching algorithm to check if the raw password maps to the stored database hash. If it does not match, the controller aborts and returns HTTP `401 Unauthorized`.
4. **Token Generation:** If both checks succeed, the controller generates a JWT token for that user using `jwtService.generateToken(user)`.
5. **Final Response:** The controller constructs an `AuthResponse` DTO containing the token, user details (`UserResponse`), and the role, returning it to the client with an HTTP `200 OK` status.

---

## 3. General Request Flow (GET, POST, PUT, DELETE)

This represents how data flows during standard operations (such as fetching a paginated list of clients, creating a product, or updating an order's status).

### Example: Fetching Paginated Clients (GET `/api/clients?page=0&size=10&sortBy=name`)

1. **Request Reception:** The controller receives the request query parameters (`page`, `size`, `sortBy`, `direction`) and a search parameter (`name`, optional).
2. **Pagination Construction:** The controller constructs a Spring Data `Pageable` instance using `PageRequest.of(page, size, Sort.by(...))`.
3. **Service Execution:** The controller calls `clientService.getAllClients(pageable)` (or `searchClientsByName` if a name search term was provided).
4. **Database Query:** The service queries the `ClientRepository`, which executes a SQL `SELECT` statement in MySQL with `LIMIT` and `OFFSET` parameters. The database returns a `Page<Client>` containing database entities.
5. **MapStruct Conversion:** The service maps the `Page<Client>` (entities) into a `Page<ClientResponseDTO>` by streaming the elements through `clientMapper::toDTO`.
6. **Response Payload:** The service returns the DTO page to the controller, which wraps it in a `ResponseEntity` and returns it as a JSON payload to the client.

---

## 4. Spring Security Integration & Decoupling Decisions

To ensure you can code the Spring Security details yourself, we designed the following setup:
* **The Dependencies are Active:** We added Spring Security and JWT dependencies to [pom.xml](file:///C:/Users/appie/Documents/myjava/projects/logitrack/pom.xml) so you have all libraries in the classpath.
* **Authentication Logic is Built:** Password hashing (via BCrypt) and JWT token signing (via JJWT) are fully implemented inside `UserService` and `JwtService`, so your database registrations and logins are functional out-of-the-box.
* **The Firewall is Bypassed:** We added a temporary [TemporarySecurityConfig.java](file:///C:/Users/appie/Documents/myjava/projects/logitrack/src/main/java/com/example/demo/config/TemporarySecurityConfig.java) which permits all requests to `/api/**`.
* **Your Custom Security Path:** You can create your `SecurityFilterChain`, JWT filter, and `UserDetailsService` inside the **`com.example.demo.Security`** package. Once you declare your own custom security configurations, you can delete `TemporarySecurityConfig.java` to secure the API.
