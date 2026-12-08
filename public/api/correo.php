<?php
// Guarda el correo de quien pidió que le avisen de nuevas respuestas.
// Recibe: POST JSON { correo, nombre, coleccionId, sitio_web }
// Responde: { ok: true } o { ok: false, error }
// Los correos NUNCA se pueden leer desde el sitio: solo en phpMyAdmin.
// Los avisos se mandan a mano (no hay envío automático de correos).

declare(strict_types=1);
require __DIR__ . '/comun.php';

$datos = leerJson();

if (esRobot($datos)) {
    responder(['ok' => true]);
}

$correo = is_string($datos['correo'] ?? null) ? trim($datos['correo']) : '';
if (strlen($correo) > MAX_CORREO || filter_var($correo, FILTER_VALIDATE_EMAIL) === false) {
    error('campos', 400);
}
$nombre = textoValido($datos['nombre'] ?? null, MAX_NOMBRE) ?? '(sin nombre)';
$coleccionId = filter_var($datos['coleccionId'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);

revisarLimite('correo');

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
    $db->prepare('INSERT INTO avisos_correo (coleccion_id, nombre, correo) VALUES (?, ?, ?)')
        ->execute([$coleccionId === false ? null : $coleccionId, $nombre, $correo]);
    responder(['ok' => true]);
} catch (PDOException $e) {
    error_log('A Bundle of Everything: no se pudo guardar el correo: ' . $e->getMessage());
    error('servidor', 500);
}
