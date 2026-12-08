// Contenido de la sección "Aviso de privacidad", tal como viene en el diseño.
// OJO: este texto es una presentación del proyecto, no un aviso de privacidad
// legal. Ver pendiente en la minuta.
//
// Cada párrafo es una lista de fragmentos; `resaltado: true` va en negritas
// cursivas, como "Bundle of Everything" o "Y esto apenas empieza.".
// `web`: texto que reemplaza a `texto` en la versión web (lg).
export const privacidad = {
  parrafosAntes: [
    [
      { texto: 'A ' },
      { texto: 'Bundle of Everything', resaltado: true },
      {
        texto:
          ' nació de una idea sencilla: reunir todas esas cosas que nos gustan, nos sorprenden, nos hacen pensar y que sentimos ganas de compartir.',
      },
    ],
    [
      {
        texto:
          'Es un espacio para coleccionar y descubrir favoritos, lecturas, música, películas, lugares y pequeños hallazgos. Aquí puedes compartir un poquito de ti y conocer lo que otras personas están leyendo, viendo, escuchando, visitando y descubriendo.',
      },
    ],
  ],

  // Frase en azul: la segunda parte va en negritas
  frase: { normal: 'A little bit of everything.', resaltado: 'A little bit of you.' },

  parrafosDespues: [
    [
      // Distinto por formato (así viene en cada diseño): celular "club", web "red social"
      { texto: 'No es un club', web: 'No es una red social' },
      {
        texto:
          ', no es una suscripción. Es simplemente un lugar para compartir cosas que crees que merecen ser compartidas y encontrar nuevas recomendaciones. Porque nunca sabes dónde vas a encontrar tu próximo libro favorito, esa canción que no dejarás de escuchar o ese café al que querrás regresar.',
      },
    ],
    [
      { texto: 'Y esto apenas empieza.', resaltado: true },
      {
        texto:
          ' Tengo muchas ideas para seguir llenando este espacio de cosas nuevas: prompts para journaling, descargables, nuevas listas de favoritos, actividades y otras cositas que se me vayan ocurriendo por el camino. Así que stay tuned, porque todavía hay mucho por compartir.',
      },
    ],
  ],
}
