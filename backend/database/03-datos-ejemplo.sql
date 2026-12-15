-- Script 3 de 3 (opcional): datos de ejemplo
-- Evaluación Final - Desarrollo de Aplicaciones Web - UNCP
-- Autor: Huamanlazo Pariona, Steven

USE estudiantes_db;

INSERT IGNORE INTO estudiantes (codigo, dni, nombres, apellidos, correo, carrera) VALUES
  ('2020001', '12345678', 'Ana',  'Quispe', 'ana@uncp.edu.pe',  'Ingenieria de Sistemas'),
  ('2020002', '87654321', 'Luis', 'Rojas',  'luis@uncp.edu.pe', 'Ingenieria de Sistemas');