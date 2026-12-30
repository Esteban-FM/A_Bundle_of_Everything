import { rutas } from './rutas'

// Contenido del sitio. Editar textos y enlaces aquí, no en los componentes.

export const marca = 'A Bundle of Everything'

const instagram = { label: 'Instagram', href: 'https://www.instagram.com/abundleof_/' }

// `fuenteWeb`: fuente del enlace en el menú de arriba (web)
const about = { label: 'About', href: rutas.about, habilitado: true, fuenteWeb: 'font-archivo font-medium' }
const favoritos = {
  label: 'Favoritos 2026',
  href: rutas.colecciones,
  habilitado: true,
  fuenteWeb: 'font-archivo font-bold',
}

// Menú de arriba en web
export const menu = [about, favoritos]

// Menú hamburguesa en celular, en este orden.
// `externo: true` → se abre en otra pestaña.
export const menuMovil = [
  { label: 'Inicio', href: rutas.inicio, habilitado: true },
  about,
  { ...instagram, habilitado: true, externo: true },
  favoritos,
]

export const footer = {
  social: 'Social',
  instagram,
  // Lleva a la página del aviso (vacía hasta tener el texto legal:
  // src/data/privacidad.js). Con `href: null` se mostraría como texto sin enlace.
  privacidad: { label: 'Aviso de privacidad', href: rutas.privacidad },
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
  // habilitado: false → el botón se muestra atenuado y no responde.
  botones: [
    { label: 'Crear mi colección', href: rutas.registro, variante: 'claro', habilitado: true },
    { label: 'Ver otras colecciones', href: rutas.colecciones, variante: 'oscuro', habilitado: true },
  ],
}

// Título "FAVORITOS DEL  2026" (se usa en Registro y en Colecciones)
export const tituloFavoritos = { izquierda: 'Favoritos del', derecha: '2026' }
