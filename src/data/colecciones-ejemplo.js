// DATOS DE EJEMPLO para maquetar el carrusel y la tarjeta abierta (20 personas).
// Se reemplazarán por src/data/respuestas.json exportado de Supabase.
// Las respuestas son texto de relleno (lorem ipsum), como en el diseño.
const corta = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
const larga =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

const respuestasEjemplo = {
  libro: corta,
  musica: corta,
  audiovisual: corta,
  comida: larga,
  cafe: corta,
  arte: corta,
  lugar: corta,
  inesperado: larga,
  frase: corta,
  favorito: corta,
}

export const coleccionesEjemplo = [
  'Gaby', 'Sofía', 'Mariana', 'Daniel', 'Valeria', 'Andrés', 'Lucía', 'Fernanda',
  'Diego', 'Camila', 'Emilio', 'Regina', 'Pablo', 'Ximena', 'Rodrigo', 'Natalia',
  'Santiago', 'María José', 'Tomás', 'Renata',
].map((nombre, i) => ({ id: i + 1, nombre, respuestas: respuestasEjemplo }))
