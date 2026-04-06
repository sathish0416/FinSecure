# FinSecure: Role-Based Financial Data Engine

FinSecure is a robust Spring Boot-based REST API designed for managing users with role-based access control (RBAC). It features secure user authentication and authorization using JSON Web Tokens (JWT).

## Features
- **User Registration:** Securely register users with hashed passwords using BCrypt.
- **JWT Authentication:** Stateful-less, secure authentication using JSON Web Tokens.
- **Role-Based Access Control (RBAC):** Protect endpoints based on user roles (`ADMIN`, `ANALYST`, etc.) using Spring Security `@PreAuthorize`.
- **Global Error Handling:** Structured and consistent error responses for validation failures, unauthorized access, and other API exceptions.

## Tech Stack
- **Framework:** Spring Boot 3.x
- **Language:** Java 17
- **Security:** Spring Security, JWT (io.jsonwebtoken)
- **Database:** PostgreSQL
- **ORM:** Hibernate / Spring Data JPA
- **Build Tool:** Maven

## API Endpoints

### Public Endpoints
- `POST /api/users/register` - Register a new user (`name`, `email`, `password`, `role`)
- `POST /api/users/login` - Authenticate a user and receive a JWT token

### Protected Endpoints
- `GET /api/users/admin/test` - Accessible only by users with the `ADMIN` role.
- `GET /api/users/analyst/test` - Accessible by users with `ADMIN` or `ANALYST` roles.

## Setup Instructions

### Prerequisites
- JDK 17
- PostgreSQL 16+
- Maven 3.8+

### Database Configuration
Ensure you have a PostgreSQL database named `finance_db` running on `localhost:5432`.
Update the database credentials in `src/main/resources/application.properties` if necessary:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/finance_db
spring.datasource.username=postgres
spring.datasource.password=your_password
```

### Running the Application
1. Clone the repository
2. Navigate to the project directory
3. Run using Maven:
```bash
mvn spring-boot:run
```
The application will start on `http://localhost:8080`.

## Testing with Postman
1. **Register** a user.
2. **Login** to get the Bearer token.
3. Attach the token in the **Authorization** tab as a **Bearer Token** to access protected endpoints.
