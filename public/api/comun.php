<?php
// Funciones que comparten guardar.php, correo.php y colecciones.php.
// Por sí solo no hace nada (abrirlo en el navegador da una página vacía).

declare(strict_types=1);

// Preguntas del formulario: deben coincidir con los `id` de
// src/data/registro.js y con las columnas de backend/schema.sql.
const PREGUNTAS = [
    'libro', 'musica', 'audiovisual', 'comida', 'cafe',
    'arte', 'lugar', 'inesperado', 'frase', 'favorito',
];

// Límites (los mismos que tiene el formulario con maxLength)
const MAX_NOMBRE = 40;
const MAX_RESPUESTA = 600;
const MAX_CORREO = 254; // el máximo que permite el estándar de correo

// Contra spam: envíos permitidos por conexión a internet en una hora.
// Es por red, no por aparato: todos los que comparten un mismo Wi-Fi (casa,
// oficina, evento) cuentan juntos, por eso el margen es amplio.
const LIMITE_POR_HORA = ['coleccion' => 30, 'correo' => 30];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

// Responde en JSON y termina.
// Éxito: { "ok": true, ... }   Error: { "ok": false, "error": "<código>" }
// Códigos de error que entiende el sitio: metodo, campos, limite, servidor.
function responder(array $datos, int $estado = 200): never
{
    http_response_code($estado);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

function error(string $codigo, int $estado): never
{
    responder(['ok' => false, 'error' => $codigo], $estado);
}

function config(): array
{
    static $config = null;
    if ($config === null) {
        $archivo = __DIR__ . '/config.php';
        if (!is_file($archivo)) {
            error_log('A Bundle of Everything: falta api/config.php');
            error('servidor', 500);
        }
        $config = require $archivo;
    }
    return $config;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $c = config();
        try {
            $pdo = new PDO(
                "mysql:host={$c['db_host']};dbname={$c['db_nombre']};charset=utf8mb4",
                $c['db_usuario'],
                $c['db_clave'],
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false,
                ],
            );
        } catch (PDOException $e) {
            // El detalle va al registro de errores del hosting, nunca al navegador
            error_log('A Bundle of Everything: no se pudo conectar a MySQL: ' . $e->getMessage());
            error('servidor', 500);
        }
    }
    return $pdo;
}

// Solo acepta POST con un cuerpo JSON (un objeto). Devuelve los datos.
function leerJson(): array
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        error('metodo', 405);
    }
    $cuerpo = file_get_contents('php://input', false, null, 0, 64 * 1024);
    $datos = json_decode((string) $cuerpo, true);
    if (!is_array($datos)) {
        error('campos', 400);
    }
    return $datos;
}

// Texto limpio: sin espacios sobrantes ni caracteres de control (se respetan
// los saltos de línea). Devuelve null si no es texto o está vacío/excede el máximo.
function textoValido(mixed $valor, int $maximo): ?string
{
    if (!is_string($valor)) {
        return null;
    }
    $limpio = trim((string) preg_replace('/[^\P{C}\n]/u', '', $valor));
    $largo = mb_strlen($limpio, 'UTF-8');
    if ($largo === 0 || $largo > $maximo) {
        return null;
    }
    return $limpio;
}

// Campo trampa: el formulario tiene un campo oculto ("sitio_web") que una
// persona nunca ve ni llena; los robots sí. Si viene lleno, se finge éxito
// sin guardar nada, para que el robot no sepa que fue descubierto.
function esRobot(array $datos): bool
{
    return isset($datos['sitio_web']) && trim((string) $datos['sitio_web']) !== '';
}

// IP de quien visita. Hostinger pone su CDN delante del sitio, así que
// REMOTE_ADDR es la del CDN (la misma para muchísimas personas). El CDN agrega
// la IP real AL FINAL de X-Forwarded-For; se toma la última, porque las
// anteriores las puede inventar quien envía.
function ipCliente(): string
{
    $reenviada = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '';
    if ($reenviada !== '') {
        $partes = array_map('trim', explode(',', $reenviada));
        $ultima = end($partes);
        if (filter_var($ultima, FILTER_VALIDATE_IP)) {
            return $ultima;
        }
    }
    return $_SERVER['REMOTE_ADDR'] ?? '';
}

// Límite de envíos por conexión y hora. Guarda una "huella" (hash de la IP
// con la sal secreta), nunca la IP. También limpia registros de más de un día.
function revisarLimite(string $tipo): void
{
    $huella = hash('sha256', ipCliente() . '|' . config()['sal']);
    $db = db();
    $db->exec('DELETE FROM envios WHERE creado < NOW() - INTERVAL 1 DAY');

    $consulta = $db->prepare(
        'SELECT COUNT(*) FROM envios WHERE huella = ? AND tipo = ? AND creado > NOW() - INTERVAL 1 HOUR'
    );
    $consulta->execute([$huella, $tipo]);
    if ((int) $consulta->fetchColumn() >= LIMITE_POR_HORA[$tipo]) {
        error('limite', 429);
    }
    $db->prepare('INSERT INTO envios (huella, tipo) VALUES (?, ?)')->execute([$huella, $tipo]);
}
