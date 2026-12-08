// Contenido de la página de Registro ("Crear mi colección").
// Textos tomados del diseño. Pendiente de confirmar con el cliente:
// - la descripción de la pregunta 02 (es igual a la de la 03)

export const registro = {
  titulo: { izquierda: 'Favoritos del', derecha: '2026' },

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
      // PENDIENTE: confirmar texto (es el mismo que la pregunta 03)
      descripcion: 'Una película, serie, documental o video que recomendarías sin pensarlo dos veces.',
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
}
