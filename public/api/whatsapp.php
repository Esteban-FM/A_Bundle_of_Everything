<?php
// Guarda el WhatsApp de quien pidió que le avisen de nuevas colecciones.
// Recibe: POST JSON { numero, nombre, coleccionId, sitio_web }
//   numero: solo dígitos, de 10 a 15 (el sitio quita espacios y guiones)
// Responde: { ok: true } o { ok: false, error }
// Los números NUNCA se pueden leer desde el sitio: solo en phpMyAdmin.

declare(strict_types=1);
require __DIR__ . '/comun.php';

$datos = leerJson();

if (esRobot($datos)) {
    responder(['ok' => true]);
}

$numero = is_string($datos['numero'] ?? null) ? $datos['numero'] : '';
if (!preg_match('/^\d{10,15}$/', $numero)) {
    error('campos', 400);
}
$nombre = textoValido($datos['nombre'] ?? null, MAX_NOMBRE) ?? '(sin nombre)';
$coleccionId = filter_var($datos['coleccionId'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);

revisarLimite('whatsapp');

try {
    $db = db();
    // Solo se enlaza a una colección que exista; si no, se guarda sin enlace
    if ($coleccionId !== false) {
        $existe = $db->prepare('SELECT 1 FROM colecciones WHERE id = ?');
        $existe->execute([$coleccionId]);
        if (!$existe->fetchColumn()) {
            $coleccionId = false;
        }
    }
    $db->prepare('INSERT INTO avisos_whatsapp (coleccion_id, nombre, numero) VALUES (?, ?, ?)')
        ->execute([$coleccionId === false ? null : $coleccionId, $nombre, $numero]);
    responder(['ok' => true]);
} catch (PDOException $e) {
    error_log('A Bundle of Everything: no se pudo guardar el WhatsApp: ' . $e->getMessage());
    error('servidor', 500);
}
