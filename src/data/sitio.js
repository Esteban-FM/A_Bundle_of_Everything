// Contenido del sitio. Editar textos y enlaces aquí, no en los componentes.
// Los href en '#' son provisionales hasta tener las URLs reales.

export const marca = 'A Bundle of Everything'

export const footer = {
  social: 'Social',
  instagram: { label: 'Instagram', href: '#' },
  privacidad: { label: 'Aviso de privacidad', href: '#' },
}

export const inicio = {
  lema: 'A bundle of everything',
  // Cuando esté el video: importarlo en Inicio.jsx desde src/assets/video/
}

export const preRegistro = {
  // Cada entrada es una línea del título apilado.
  // estilo: 'normal' | 'italica' | 'extendida' (se estira al ancho de la línea más larga)
  titulo: [
    { texto: 'A', estilo: 'normal' },
    { texto: 'Bundle', estilo: 'italica' },
    { texto: 'Of', estilo: 'normal' },
    { texto: 'Every', estilo: 'extendida' },
    { texto: 'Thing', estilo: 'extendida' },
  ],
  // Líneas de la descripción tal como van cortadas en el diseño.
  // La última se centra; las demás se justifican.
  descripcion: [
    'Un espacio para',
    'coleccionar y compartir',
    'favoritos, recuerdos,',
    'lecturas y',
    'descubrimientos.',
  ],
  botones: [
    { label: 'Crear mi colección', href: '#crear', variante: 'claro' },
    { label: 'Ver otras colecciones', href: '#colecciones', variante: 'oscuro' },
  ],
}

export const sello = {
  arriba: 'Little things',
  abajo: 'Worth sharing.',
  centro: ['A Bundle of', 'Everything'],
  anioInicio: '20',
  anioFin: '26',
}
