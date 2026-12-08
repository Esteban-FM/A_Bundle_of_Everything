<?php
// Guarda una colección (nombre + 10 respuestas) que llega del formulario.
// Recibe: POST JSON { nombre, libro, musica, …, favorito, sitio_web }
// Responde: { ok: true, id } o { ok: false, error }

declare(strict_types=1);
require __DIR__ . '/comun.php';

$datos = leerJson();

if (esRobot($datos)) {
    responder(['ok' => true, 'id' => null]);
}

// Todas las respuestas son obligatorias, igual que en el formulario
$nombre = textoValido($datos['nombre'] ?? null, MAX_NOMBRE);
if ($nombre === null) {
    error('campos', 400);
}
$respuestas = [];
foreach (PREGUNTAS as $pregunta) {
    $texto = textoValido($datos[$pregunta] ?? null, MAX_RESPUESTA);
    if ($texto === null) {
        error('campos', 400);
    }
    $respuestas[$pregunta] = $texto;
}

revisarLimite('coleccion');

try {
    $columnas = implode(', ', PREGUNTAS);
    $marcas = implode(', ', array_fill(0, count(PREGUNTAS), '?'));
    $db = db();
    $db->prepare("INSERT INTO colecciones (nombre, $columnas) VALUES (?, $marcas)")
        ->execute([$nombre, ...array_values($respuestas)]);
    responder(['ok' => true, 'id' => (int) $db->lastInsertId()]);
} catch (PDOException $e) {
    error_log('A Bundle of Everything: no se pudo guardar la colección: ' . $e->getMessage());
    error('servidor', 500);
}
