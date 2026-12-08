-- Estructura de la base de datos de A Bundle of Everything.
-- Se pega UNA SOLA VEZ en phpMyAdmin (Hostinger → Databases → phpMyAdmin →
-- elegir la base de datos → pestaña "SQL" → pegar todo → "Continuar").
-- No se sube al sitio: es solo para crear las tablas.

-- Colecciones: el nombre y las 10 respuestas de cada persona.
-- `visible` = 0 oculta una colección del sitio sin borrarla (útil si llega
-- algo inapropiado: se cambia desde phpMyAdmin).
CREATE TABLE IF NOT EXISTS colecciones (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(40)  NOT NULL,
  libro       TEXT NOT NULL,
  musica      TEXT NOT NULL,
  audiovisual TEXT NOT NULL,
  comida      TEXT NOT NULL,
  cafe        TEXT NOT NULL,
  arte        TEXT NOT NULL,
  lugar       TEXT NOT NULL,
  inesperado  TEXT NOT NULL,
  frase       TEXT NOT NULL,
  favorito    TEXT NOT NULL,
  visible     TINYINT(1) NOT NULL DEFAULT 1,
  creada      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Correo de quien pidió que le avisen de nuevas respuestas. Va APARTE de las
-- colecciones y el sitio nunca lo puede leer: solo se ve aquí, en phpMyAdmin.
-- Los avisos se mandan a mano desde el correo del proyecto.
CREATE TABLE IF NOT EXISTS avisos_correo (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  coleccion_id  INT UNSIGNED NULL,
  nombre        VARCHAR(40)  NOT NULL,
  correo        VARCHAR(254) NOT NULL,
  creado        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY (coleccion_id),
  CONSTRAINT fk_correo_coleccion FOREIGN KEY (coleccion_id)
    REFERENCES colecciones (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Control de envíos (contra spam): una fila por envío. La IP NO se guarda:
-- solo una "huella" irreversible (hash) para contar envíos por conexión.
-- Cada vez que llega un envío, el sitio borra las filas de más de un día.
CREATE TABLE IF NOT EXISTS envios (
  id      INT UNSIGNED NOT NULL AUTO_INCREMENT,
  huella  CHAR(64)    NOT NULL,
  tipo    VARCHAR(12) NOT NULL,
  creado  DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY (huella, tipo, creado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
