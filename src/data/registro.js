// Contenido de la página de Registro ("Crear mi colección").
// Textos tomados del diseño y confirmados con el cliente.

export const registro = {
  // Encabezado de la tarjeta: "little things / worth (sharing)"
  encabezado: {
    linea1: ['little', 'things'],
    linea2: ['worth', 'sharing'], // la última palabra va resaltada en óvalo
  },

  campos: [
    {
      id: 'nombre',
      etiqueta: 'Nombre',
      descripcion: 'Este nombre será el título de tu colección, estará visible para otras personas.',
      tipo: 'texto',
    },
    // Preguntas 01–10. El `id` es el mismo de src/data/preguntas.js, así cada
    // respuesta aparece en su renglón de la tarjeta abierta.
    {
      id: 'libro',
      numero: '01',
      etiqueta: 'Algo que leíste y te voló la mente.',
      descripcion:
        'Un libro, ensayo, artículo, nota, una frase. Algo que te hizo pensar y que te gustaría que más personas leyeran.',
      tipo: 'area',
    },
    {
      id: 'musica',
      numero: '02',
      etiqueta: 'Descubrimiento o redescubrimiento musical del 2026.',
      descripcion: '¡Canción, álbum o artista que escuchaste sin parar!',
      tipo: 'area',
    },
    {
      id: 'audiovisual',
      numero: '03',
      etiqueta: 'Algo que viste y te urge que todos vean.',
      descripcion: 'Una película, serie, documental o video que recomendarías sin pensarlo dos veces.',
      tipo: 'area',
    },
    {
      id: 'comida',
      numero: '04',
      etiqueta: 'Joyita gastronómica del año.',
      descripcion: 'Una receta, un platillo o un restaurante que merece estar en el radar de todos.',
      tipo: 'area',
    },
    {
      id: 'cafe',
      numero: '05',
      etiqueta: 'El mejor café, té o matcha que probaste este año.',
      descripcion: 'Ese lugar o bebida que recomendarías probar al menos una vez.',
      tipo: 'area',
    },
    {
      id: 'arte',
      numero: '06',
      etiqueta: 'Una obra de arte que te impactó.',
      descripcion: 'Una pintura, fotografía, escultura, exposición o artista que te dejó pensando.',
      tipo: 'area',
    },
    {
      id: 'lugar',
      numero: '07',
      etiqueta: 'Un lugar que descubriste y recomendarías visitar.',
      descripcion: 'Una ciudad, un museo, una librería, una tienda, un lugar que quisieras compartir.',
      tipo: 'area',
    },
    {
      id: 'inesperado',
      numero: '08',
      etiqueta: 'El acontecimiento más top del año.',
      descripcion: 'Una noticia, una coincidencia, algo que jamás imaginaste que sucedería.',
      tipo: 'area',
    },
    {
      id: 'frase',
      numero: '09',
      etiqueta: 'Una frase que definió tu año.',
      descripcion: 'Algo que leíste, escuchaste o pensaste y que terminó acompañándote durante estos meses.',
      tipo: 'area',
    },
    {
      id: 'favorito',
      numero: '10',
      etiqueta: 'El favorito de tus favoritos.',
      descripcion:
        'Si solo pudieras compartir una cosa de todo lo que descubriste, disfrutaste o viviste este año, ¿cuál sería?',
      tipo: 'area',
    },
  ],

  boton: 'Compartir',

  // Descripción de la columna izquierda en web, con los cortes de línea del
  // diseño. En la línea `fila`, la segunda parte se alinea a la derecha.
  // `resaltado: true` va en Archivo Medium; lo demás en Archivo Light.
  descripcionWeb: [
    { texto: 'Una colección de cosas que' },
    { texto: 'hicieron especial' },
    { fila: [{ texto: 'tu año y que' }, { texto: 'vale la', resaltado: true }] },
    { texto: 'pena compartir.', resaltado: true },
  ],

  // Tarjeta emergente que aparece después de "Compartir"
  popup: {
    titulo: { resaltado: 'More favorites', resto: 'are coming!' },
    // PROVISIONAL: adaptado del diseño (que pedía correo). Confirmar texto final.
    descripcion: 'Déjanos tu WhatsApp y te avisaremos cuando haya nuevas respuestas para descubrir.',
    // PROVISIONAL: número de ejemplo. Confirmar formato/país (¿México, 10 dígitos?).
    placeholder: '55 1234 5678',
    boton: 'Avisarme',
    cerrar: 'Cerrar',
  },

  // Mensajes cuando algo falla al compartir o al dejar el WhatsApp.
  // PROVISIONALES: confirmar el texto final con el cliente.
  mensajes: {
    conexion: 'No pudimos conectarnos. Revisa tu internet e inténtalo de nuevo; tus respuestas siguen aquí.',
    servidor: 'Algo salió mal de nuestro lado. Inténtalo de nuevo en un momento; tus respuestas siguen aquí.',
    campos: 'Revisa que todas las preguntas tengan respuesta e inténtalo de nuevo.',
    limite: 'Ya recibimos varios envíos desde este dispositivo. Inténtalo de nuevo más tarde.',
    // Tarjeta de WhatsApp (ahí no hay respuestas que conservar)
    whatsappCampos: 'Revisa el número: deben ser de 10 a 15 dígitos.',
    whatsappOtro: 'No pudimos guardar tu número. Inténtalo de nuevo.',
  },
}
