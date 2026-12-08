// Preguntas de la colección, en el orden en que aparecen en la tarjeta.
// Tomadas de tarjeta_*_info.svg, con la ortografía corregida (pedido del usuario):
// - "07. Algo inesperado" estaba repetido como 07 → se numeró 08
// - "Si o si" → "Sí o sí"; "Obra de arte qué me impresionó" → "que"; "etc" → "etc."
// - "El mejooor café" se deja así (alargamiento intencional, no es error)
// `nota`: aclaración pequeña junto al título.
export const preguntas = [
  { id: 'libro', numero: '01', titulo: 'Libro que sí o sí debes leer', nota: '(libro, ensayo, nota, etc.)' },
  { id: 'musica', numero: '02', titulo: 'Escuché sin parar' },
  { id: 'audiovisual', numero: '03', titulo: 'Contenido audiovisual imperdible', nota: '(peli, serie, etc.)' },
  { id: 'comida', numero: '04', titulo: 'Joyita gastronómica' },
  { id: 'cafe', numero: '05', titulo: 'El mejooor café' },
  { id: 'arte', numero: '06', titulo: 'Obra de arte que me impresionó' },
  { id: 'lugar', numero: '07', titulo: 'Lugar más top' },
  { id: 'inesperado', numero: '08', titulo: 'Algo inesperado' },
  // 09–10: no venían en el diseño de la tarjeta; títulos en primera persona
  // como las demás (confirmados por el usuario)
  { id: 'frase', numero: '09', titulo: 'Una frase que definió mi año' },
  { id: 'favorito', numero: '10', titulo: 'El favorito de mis favoritos' },
]
