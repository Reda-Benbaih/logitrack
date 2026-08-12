# LogiTrack

LogiTrack is a full-stack logistics management application: it lets a company manage
clients, products, and orders through a REST API secured with Spring Security and JWT,
consumed by a React single-page application. Access to every feature is controlled by
role — **ADMIN**, **MANAGER**, **AGENT** — enforced on both the backend and the frontend.

<p align="center">
  <img src="demonstration/01-login.png" alt="Login page" width="49%">
  <img src="demonstration/03-dashboard.png" alt="Dashboard" width="49%">
</p>

## Features

- JWT authentication (register / login), stateless sessions, BCrypt password hashing
- Role-based access control (`@PreAuthorize` on the API, route guards on the frontend)
- Client management: list, detail, create, edit, delete, search by name
- Product management: list, detail, create, edit, delete, filter by category/price, low-stock view
- Order management: create with multiple line items, status workflow
  (`EN_ATTENTE` → `EXPEDIEE` → `LIVREE`), filter by status/client
- User management (ADMIN only): create, edit, delete, change role
- Dashboard with role-aware statistics (counts, low-stock products, best seller, recent orders)
- Server-side pagination, sorting, and search on every list endpoint
- Client-side form validation (React Hook Form + Yup) backed by server-side validation
  (Bean Validation)

## Tech stack

| Layer | Technologies |
|---|---|
| Backend | Java 21, Spring Boot 3.2, Spring Security, JWT (jjwt), Spring Data JPA, MapStruct, MySQL, Flyway |
| Frontend | React 19, Vite, Axios, React Router DOM, React Hook Form, Yup, CSS3 |
| DevOps | Docker, Docker Compose, Nginx, Git |

## Project structure

```
logitrack/
├── back-end/          Spring Boot API (Controller → Service → Repository → Entity)
├── frontend/           React application (Vite)
├── docker-compose.yml  Runs the full stack: MySQL + backend + frontend
└── presentation/        Slide deck and revision material for the project defense
```

## Running the project

### Option A — Docker Compose (recommended)

Requires Docker Desktop running. From the repository root:

```bash
docker compose up --build
```

This builds and starts three containers:

| Service | URL | Description |
|---|---|---|
| `frontend` | http://localhost:5173 | React app, served by Nginx |
| `backend` | http://localhost:8080/api | Spring Boot REST API |
| `mysql` | internal only (`mysql:3306`) | Database, not exposed to the host |

The database schema is created automatically on first start via Flyway — no manual
setup needed. Data persists between restarts in a named Docker volume (`mysql_data`);
to start completely fresh:

```bash
docker compose down -v
```

### Option B — Run locally without Docker

Requires a local MySQL 8 server and Java 21 / Node 20 installed.

**Backend:**
```bash
cd back-end
./mvnw spring-boot:run
```
Update `back-end/src/main/resources/application.properties` if your local MySQL
credentials differ from the defaults (`root` / `Reda@reda55`, database
`logitrack_db`, created automatically).

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```
The frontend expects the API at `http://localhost:8080/api` (see `frontend/.env`).

## Getting started once it's running

There is no seeded account — the first user is created through the app itself:

1. Open http://localhost:5173 and go to **Register**.
2. Fill in the form and pick **ADMIN** as the role.
3. Log in — you now have full access, including user management at `/users`, where
   you can create further MANAGER/AGENT accounts.

## Roles & permissions

| | ADMIN | MANAGER | AGENT |
|---|---|---|---|
| Manage users | ✅ | ❌ | ❌ |
| Manage clients / products / orders | ✅ | ✅ | view only |
| Change order status | ✅ | ✅ | ✅ (own scope) |
| Delete data | ✅ | ❌ | ❌ |
| View statistics | ✅ | ✅ | ❌ |

## Main API endpoints

| Endpoint | Access |
|---|---|
| `POST /api/auth/register`, `POST /api/auth/login` | Public |
| `GET/POST/PUT/DELETE /api/clients` | ADMIN, MANAGER (delete: ADMIN) |
| `GET/POST/PUT/DELETE /api/products`, `GET /api/products/low-stock` | ADMIN, MANAGER (delete: ADMIN) |
| `GET/POST /api/orders`, `PUT /api/orders/{id}/status` | ADMIN, MANAGER, AGENT |
| `GET/POST/PUT/DELETE /api/users` | ADMIN only |
| `GET /api/statistics` | ADMIN, MANAGER |

All list endpoints accept `page`, `size`, `sortBy`, and `direction` query parameters.

## Author

Reda Benbaih — ENAA, Brief Jury Blanc N°2, Java 2026.
