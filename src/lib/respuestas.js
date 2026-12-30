// Conexión con el backend (archivos PHP de public/api/, en el hosting Hostinger).
//
// Modo simulado: en `pnpm dev` y en la vista previa de GitHub Pages
// (VITE_API_SIMULADA=1) no hay PHP, así que se finge el envío y se muestran
// las colecciones de ejemplo. En Hostinger se usa el backend real.
// En desarrollo, abrir una página con ?probar-error simula una falla del
// servidor para ver los mensajes de error.
import { coleccionesEjemplo } from '../data/colecciones-ejemplo'

const SIMULADA = import.meta.env.DEV || import.meta.env.VITE_API_SIMULADA === '1'
const API = `${import.meta.env.BASE_URL}api/`
const ESPERA_MAXIMA = 15000 // ms; si el servidor no responde, se avisa

// Error con un código que el sitio sabe explicar (ver `mensajes` en
// src/data/registro.js): 'conexion' | 'campos' | 'limite' | 'servidor'
export class ErrorEnvio extends Error {
  constructor(codigo) {
    super(codigo)
    this.codigo = codigo
  }
}

async function simular(resultado) {
  await new Promise((r) => setTimeout(r, 600))
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('probar-error')) {
    throw new ErrorEnvio('servidor')
  }
  return resultado
}

async function llamar(archivo, opciones = {}) {
  let respuesta
  try {
    respuesta = await fetch(API + archivo, { ...opciones, signal: AbortSignal.timeout(ESPERA_MAXIMA) })
  } catch {
    // Sin internet, o el servidor tardó demasiado
    throw new ErrorEnvio('conexion')
  }
  const datos = await respuesta.json().catch(() => null)
  if (!respuesta.ok || !datos?.ok) {
    const codigo = datos?.error
    throw new ErrorEnvio(['campos', 'limite'].includes(codigo) ? codigo : 'servidor')
  }
  return datos
}

const enviarJson = (archivo, cuerpo) =>
  llamar(archivo, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cuerpo),
  })

// Guarda la colección (nombre + 10 respuestas + campo trampa `sitio_web`).
// Devuelve el id de la colección, que luego enlaza el correo.
export async function guardarRespuesta(datos) {
  if (SIMULADA) {
    console.info('[simulado] colección que se guardaría:', datos)
    return simular(null)
  }
  const { id } = await enviarJson('guardar.php', datos)
  return id
}

// Guarda el correo de quien quiere que le avisen de nuevas respuestas.
export async function guardarCorreo({ correo, nombre, coleccionId }) {
  if (SIMULADA) {
    console.info('[simulado] correo que se guardaría:', { correo, nombre, coleccionId })
    return simular(undefined)
  }
  await enviarJson('correo.php', { correo, nombre, coleccionId })
}

// Colecciones visibles: [{ id, nombre, respuestas: { libro, … } }]
export async function obtenerColecciones() {
  if (SIMULADA) return simular(coleccionesEjemplo)
  // no-cache: que quien acaba de compartir vea ya su colección, y no una
  // lista guardada por su navegador un momento antes
  const { colecciones } = await llamar('colecciones.php', { cache: 'no-cache' })
  return colecciones
}
