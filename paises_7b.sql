-- =====================================================
-- Base de datos Paises_7B
-- Países de Latinoamérica y provincias de Argentina
-- =====================================================

DROP DATABASE IF EXISTS Paises_7B;
CREATE DATABASE Paises_7B CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE Paises_7B;

-- ---------- TABLAS ----------

CREATE TABLE paises (
    pais_id          INT AUTO_INCREMENT PRIMARY KEY,
    pais_descripcion VARCHAR(50) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE provincias (
    pro_id          INT AUTO_INCREMENT PRIMARY KEY,
    pais_id         INT NOT NULL,
    pro_descripcion VARCHAR(50) NOT NULL,
    FOREIGN KEY (pais_id) REFERENCES paises(pais_id)
) ENGINE=InnoDB;

-- ---------- PAÍSES DE LATINOAMÉRICA ----------

INSERT INTO paises (pais_descripcion) VALUES
    ('Argentina'),
    ('Bolivia'),
    ('Brasil'),
    ('Chile'),
    ('Colombia'),
    ('Costa Rica'),
    ('Cuba'),
    ('Ecuador'),
    ('El Salvador'),
    ('Guatemala'),
    ('Haití'),
    ('Honduras'),
    ('México'),
    ('Nicaragua'),
    ('Panamá'),
    ('Paraguay'),
    ('Perú'),
    ('República Dominicana'),
    ('Uruguay'),
    ('Venezuela');

-- ---------- PROVINCIAS DE ARGENTINA (pais_id = 1) ----------

INSERT INTO provincias (pais_id, pro_descripcion) VALUES
    (1, 'Buenos Aires'),
    (1, 'Catamarca'),
    (1, 'Chaco'),
    (1, 'Chubut'),
    (1, 'Córdoba'),
    (1, 'Corrientes'),
    (1, 'Entre Ríos'),
    (1, 'Formosa'),
    (1, 'Jujuy'),
    (1, 'La Pampa'),
    (1, 'La Rioja'),
    (1, 'Mendoza'),
    (1, 'Misiones'),
    (1, 'Neuquén'),
    (1, 'Río Negro'),
    (1, 'Salta'),
    (1, 'San Juan'),
    (1, 'San Luis'),
    (1, 'Santa Cruz'),
    (1, 'Santa Fe'),
    (1, 'Santiago del Estero'),
    (1, 'Tierra del Fuego'),
    (1, 'Tucumán'),
    (1, 'Ciudad Autónoma de Buenos Aires');

-- ---------- USUARIO PARA LA APP DE NODE.JS ----------
-- (Node no puede entrar como root porque root usa "sudo")

CREATE USER IF NOT EXISTS 'paises_user'@'localhost' IDENTIFIED BY 'paises123';
GRANT ALL PRIVILEGES ON Paises_7B.* TO 'paises_user'@'localhost';
FLUSH PRIVILEGES;

-- ---------- VERIFICACIÓN ----------

SELECT * FROM paises;
SELECT p.pais_descripcion, pr.pro_descripcion
FROM provincias pr
JOIN paises p ON p.pais_id = pr.pais_id;
