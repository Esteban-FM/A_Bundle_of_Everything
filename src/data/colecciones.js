// Contenido de la página "Ver otras colecciones".

export const colecciones = {
  // Texto debajo del carrusel; la segunda línea separa "tu año y que" del resaltado
  descripcion: {
    linea1: 'Una colección de cosas que hicieron especial',
    linea2: 'tu año y que',
    resaltado: 'vale la pena compartir.',
  },
  // Para lectores de pantalla mientras cargan las colecciones
  cargando: 'Cargando colecciones',
  // PROVISIONALES: confirmar el texto final con el cliente
  mensajes: {
    vacio: 'Todavía no hay colecciones. ¡Sé la primera persona en compartir la tuya!',
    error: 'No pudimos cargar las colecciones. Recarga la página en un momento.',
  },
  // Las tarjetas se intercalan en este orden de colores
  colores: ['rosa', 'azul', 'amarilla'],
}

// Color de fondo de cada tarjeta (tokens de src/index.css)
export const COLORES_TARJETA = {
  rosa: 'var(--color-rosa)',
  azul: 'var(--color-azul-claro)',
  amarilla: 'var(--color-amarillo)',
}
