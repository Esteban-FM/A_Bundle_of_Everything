import { tituloFavoritos } from '../data/sitio'

// Título "FAVORITOS DEL  2026" en Archivo Bold. Su animación de entrada está en
// src/lib/animaciones.js → animarTituloFavoritos (usa las clases titulo-izq/der).
export default function TituloFavoritos({ className = '' }) {
  return (
    <h1
      aria-label={`${tituloFavoritos.izquierda} ${tituloFavoritos.derecha}`}
      className={`flex w-[78%] max-w-sm justify-between font-archivo text-[15px] font-bold tracking-[0.3em] text-tinta uppercase lg:w-[calc(var(--d)*450)] lg:max-w-none lg:text-[calc(var(--d)*24)] ${className}`}
    >
      <span aria-hidden="true" className="titulo-izq">{tituloFavoritos.izquierda}</span>
      <span aria-hidden="true" className="titulo-der">{tituloFavoritos.derecha}</span>
    </h1>
  )
}
