import { rutas } from './rutas'

// Contenido del sitio. Editar textos y enlaces aquí, no en los componentes.
// Los href en '#' son provisionales hasta tener las URLs reales.

export const marca = 'A Bundle of Everything'

export const footer = {
  social: 'Social',
  instagram: { label: 'Instagram', href: '#' },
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
  // "Ver otras colecciones": activo SOLO en desarrollo (pnpm dev) para ir
  // probando la página; en el sitio publicado sigue inhabilitado.
  // Cambiar a `true` cuando ya haya registros de varias personas.
  botones: [
    { label: 'Crear mi colección', href: rutas.registro, variante: 'claro', habilitado: true },
    { label: 'Ver otras colecciones', href: rutas.colecciones, variante: 'oscuro', habilitado: import.meta.env.DEV },
  ],
}

// Título "FAVORITOS DEL  2026" (se usa en Registro y en Colecciones)
export const tituloFavoritos = { izquierda: 'Favoritos del', derecha: '2026' }
