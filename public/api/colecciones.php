<?php
// Entrega las colecciones visibles para la página "Ver otras colecciones".
// Solo nombre y respuestas: los WhatsApp nunca salen de aquí.
// Responde: { ok: true, colecciones: [ { id, nombre, respuestas: { libro, … } } ] }

declare(strict_types=1);
require __DIR__ . '/comun.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    error('metodo', 405);
}

try {
    $columnas = implode(', ', PREGUNTAS);
    $filas = db()->query("SELECT id, nombre, $columnas FROM colecciones WHERE visible = 1 ORDER BY id")->fetchAll();
} catch (PDOException $e) {
    error_log('A Bundle of Everything: no se pudieron leer las colecciones: ' . $e->getMessage());
    error('servidor', 500);
}

$colecciones = array_map(static function (array $fila): array {
    $respuestas = [];
    foreach (PREGUNTAS as $pregunta) {
        $respuestas[$pregunta] = $fila[$pregunta];
    }
    return ['id' => (int) $fila['id'], 'nombre' => $fila['nombre'], 'respuestas' => $respuestas];
}, $filas);

// Se puede guardar en caché un minuto: aligera el servidor si mucha gente entra a la vez
header('Cache-Control: public, max-age=60');
responder(['ok' => true, 'colecciones' => $colecciones]);
