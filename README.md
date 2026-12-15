# Sistema de Gestión de Estudiantes (JWT)

Evaluación Final - Desarrollo de Aplicaciones Web - UNCP (Facultad de Ingeniería de Sistemas)

Aplicación web con autenticación JWT y CRUD de estudiantes.

## Estructura
- `backend/`  : Java 17+, Spring Boot, Spring Security + JWT, Spring Data JPA, MySQL
- `frontend/` : React (Vite) + Axios, token JWT guardado en LocalStorage

## Backend
Requiere MySQL en `localhost:3306` (la base `estudiantes_db` se crea sola).

Scripts SQL en `backend/database/` (ejecutar en orden): `01-crear-base-de-datos.sql` (base), `02-crear-tablas.sql` (tablas `usuarios` y `estudiantes`) y `03-datos-ejemplo.sql` (datos de prueba, opcional). Hibernate también crea las tablas al iniciar.

    cd backend
    $env:DB_PASSWORD="tu_contraseña_mysql"
    .\mvnw.cmd spring-boot:run

Endpoints:
- `POST /register` y `POST /login` (públicos)
- `GET /students`, `POST /students`, `PUT /students/{id}`, `DELETE /students/{id}` (requieren `Authorization: Bearer <token>`)

## Frontend

    cd frontend
    npm install
    npm run dev

Abrir http://localhost:5173

## Autor
Apellidos y Nombres: Huamanlazo Pariona, Steven  
Fecha: 15 de diciembre de 2026