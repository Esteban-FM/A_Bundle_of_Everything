<?php
// PLANTILLA de configuración (solo referencia). El archivo real es `config.php`
// (misma carpeta), que NO está en GitHub: lo crea la publicación a Hostinger
// (.github/workflows/hostinger.yml) con los "secretos" del repositorio.
// El .htaccess impide que estos archivos se descarguen desde el navegador.

return [
    // Hostinger → Databases → MySQL Databases (tal como aparecen, con prefijo)
    'db_host' => 'localhost',
    'db_nombre' => 'u000000000_bundle',
    'db_usuario' => 'u000000000_usuario',
    'db_clave' => 'CONTRASEÑA',

    // Texto largo y secreto cualquiera (p. ej. 40 letras y números al azar).
    // Sirve para que la "huella" anti-spam no se pueda revertir a la IP.
    'sal' => 'CAMBIAR-POR-UN-TEXTO-LARGO-Y-SECRETO',
];
