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
## Capturas

### Frontend (React)

**Acceso al sistema (login y registro de usuario)**

![Login](docs/capturas/01-login.png)

**Listado de estudiantes**

![Listado de estudiantes](docs/capturas/02-lista-estudiantes.png)

**Formulario de registro**

![Formulario de registro](docs/capturas/03-formulario-registro.png)

**Registro exitoso**

![Registro exitoso](docs/capturas/04-registro-exitoso.png)

**Edición de un estudiante**

![Edición](docs/capturas/05-edicion.png)

**Estudiante actualizado**

![Estudiante actualizado](docs/capturas/05b-edicion-guardada.png)

**Diseño responsive (móvil)**

![Vista móvil](docs/capturas/06-responsive-movil.png)

**Validación: código duplicado**

![Validación](docs/capturas/07-validacion-error.png)

### Backend (Spring Boot + JWT)

**Servidor en ejecución y conexión a MySQL**

![Backend en ejecución](docs/capturas/08-backend-corriendo.png)

**API protegida: 401 sin token y 200 con token JWT**

![API con JWT](docs/capturas/09-api-401-y-200.png)

### Repositorio en GitHub

![Repositorio](docs/capturas/10-github-repo.png)

![Historial de commits](docs/capturas/11-github-commits.png)