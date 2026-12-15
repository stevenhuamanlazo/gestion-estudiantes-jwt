-- Sistema de Gestión de Estudiantes (JWT)
-- Evaluación Final - Desarrollo de Aplicaciones Web - UNCP
-- Autor: Huamanlazo Pariona, Steven
--
-- Nota: la aplicación también crea estas tablas automáticamente al iniciar
-- (spring.jpa.hibernate.ddl-auto=update). Este script sirve para crear la
-- base manualmente o como documentación del modelo de datos.

CREATE DATABASE IF NOT EXISTS estudiantes_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE estudiantes_db;

-- Usuarios del sistema (autenticación JWT). La contraseña se guarda con BCrypt.
CREATE TABLE IF NOT EXISTS usuarios (
  id        BIGINT       NOT NULL AUTO_INCREMENT,
  username  VARCHAR(50)  NOT NULL,
  password  VARCHAR(255) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_usuarios_username (username)
) ENGINE=InnoDB;

-- Estudiantes (CRUD)
CREATE TABLE IF NOT EXISTS estudiantes (
  id         BIGINT       NOT NULL AUTO_INCREMENT,
  codigo     VARCHAR(20)  NOT NULL,
  dni        VARCHAR(8)   NOT NULL,
  nombres    VARCHAR(100) NOT NULL,
  apellidos  VARCHAR(100) NOT NULL,
  correo     VARCHAR(120) NOT NULL,
  carrera    VARCHAR(120) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_estudiantes_codigo (codigo),
  UNIQUE KEY uk_estudiantes_dni (dni)
) ENGINE=InnoDB;

-- Datos de ejemplo (opcional)
INSERT IGNORE INTO estudiantes (codigo, dni, nombres, apellidos, correo, carrera) VALUES
  ('2020001', '12345678', 'Ana',  'Quispe', 'ana@uncp.edu.pe',  'Ingenieria de Sistemas'),
  ('2020002', '87654321', 'Luis', 'Rojas',  'luis@uncp.edu.pe', 'Ingenieria de Sistemas');