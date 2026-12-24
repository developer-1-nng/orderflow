# Orderflow

Orderflow is a starter order-processing application with a Spring Boot backend, PostgreSQL database, and Angular frontend.

## Tech stack

- Java 21 and Spring Boot 4
- PostgreSQL 16, Spring Data JPA, and Flyway
- Angular 22, TypeScript, and Node.js
- Docker Compose for the database

## How to run

Prerequisites: Docker with Compose, Java 21, Node.js/npm, and the Angular CLI.

Start PostgreSQL from the repository root:

```bash
docker compose up -d
```

In a separate terminal, start the backend:

```bash
cd backend
./mvnw spring-boot:run
```

In another terminal, install frontend dependencies (first run only) and start Angular:

```bash
cd frontend
npm ci
ng serve
```

The Angular app is available at `http://localhost:4200/`. Its development proxy forwards API requests to the backend at `http://localhost:8080`; for example, `GET /api/ping`.
