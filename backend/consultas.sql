-- Consultas útiles para el día a día (no se sube al sitio).
-- Dónde: Hostinger → Databases → phpMyAdmin → clic en la base de datos →
-- pestaña "SQL" → pegar UNA consulta → "Continuar".
-- Ninguna de estas consultas borra ni cambia datos.


-- 1) LISTA PARA EL ENVÍO MASIVO (avisos por correo)
-- Da cuántas personas hay y todos sus correos en una sola línea, separados
-- por comas y sin repetidos. Si la lista sale cortada con "...", arriba de
-- los resultados: "+ Opciones" → "Textos completos" → "Continuar".
--
-- Cómo enviar: webmail de hola@abundleofeverything.com → correo nuevo →
--   Para: hola@abundleofeverything.com
--   CCO (copia oculta / BCC): pegar la lista
-- SIEMPRE en CCO, nunca en "Para" ni "CC": si no, cada persona vería los
-- correos de las demás (el aviso de privacidad promete que no).
-- Si son más de ~50, mandarlo en varios envíos (ver consulta 2).
SET SESSION group_concat_max_len = 100000;
SELECT COUNT(DISTINCT LOWER(correo)) AS cuantos,
       GROUP_CONCAT(DISTINCT LOWER(correo) ORDER BY LOWER(correo) SEPARATOR ', ') AS lista
FROM avisos_correo;


-- 2) LISTA EN GRUPOS DE 50 (solo si son muchos)
-- Cada fila es un grupo listo para pegar en CCO.
SET SESSION group_concat_max_len = 100000;
SELECT FLOOR((n - 1) / 50) + 1 AS grupo,
       COUNT(*) AS cuantos,
       GROUP_CONCAT(correo ORDER BY correo SEPARATOR ', ') AS lista
FROM (
  SELECT correo, ROW_NUMBER() OVER (ORDER BY correo) AS n
  FROM (SELECT DISTINCT LOWER(correo) AS correo FROM avisos_correo) AS unicos
) AS numerados
GROUP BY grupo
ORDER BY grupo;


-- 3) QUIÉN DEJÓ SU CORREO (con su nombre y fecha)
SELECT nombre, correo, creado
FROM avisos_correo
ORDER BY creado DESC;


-- Para que alguien DEJE DE RECIBIR avisos (lo permite el aviso de
-- privacidad): abrir la tabla avisos_correo, buscar su correo y borrar esa
-- fila con "Borrar" en la fila. Nunca usar DROP.
