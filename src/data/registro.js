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
    {
      id: 'lectura',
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
      descripcion: 'Una canción, álbum que recomendarías.',
      tipo: 'area',
    },
    {
      id: 'visual',
      numero: '03',
      etiqueta: 'Algo que viste y te urge que todos vean.',
      descripcion: 'Una película, serie, documental o video que recomendarías sin pensarlo dos veces.',
      tipo: 'area',
    },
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
