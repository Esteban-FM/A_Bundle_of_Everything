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
    // Preguntas 01–08. El `id` es el mismo de src/data/preguntas.js, así cada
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
    // PROVISIONAL (04–08): etiqueta = título de la tarjeta, sin descripción.
    // Pendiente que el cliente pase la etiqueta y descripción finales.
    { id: 'comida', numero: '04', etiqueta: 'Joyita gastronómica.', tipo: 'area' },
    { id: 'cafe', numero: '05', etiqueta: 'El mejooor café.', tipo: 'area' },
    { id: 'arte', numero: '06', etiqueta: 'Obra de arte que me impresionó.', tipo: 'area' },
    { id: 'lugar', numero: '07', etiqueta: 'Lugar más top.', tipo: 'area' },
    { id: 'inesperado', numero: '08', etiqueta: 'Algo inesperado.', tipo: 'area' },
  ],

  boton: 'Compartir',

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
}
