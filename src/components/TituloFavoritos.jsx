import { tituloFavoritos } from '../data/sitio'

// Título "FAVORITOS DEL  2026". Su animación de entrada está en
// src/lib/animaciones.js → animarTituloFavoritos (usa las clases titulo-izq/der).
export default function TituloFavoritos({ className = '' }) {
  return (
    <h1
      aria-label={`${tituloFavoritos.izquierda} ${tituloFavoritos.derecha}`}
      className={`flex w-[78%] max-w-sm justify-between text-[15px] font-bold tracking-[0.3em] text-tinta uppercase ${className}`}
    >
      <span aria-hidden="true" className="titulo-izq">{tituloFavoritos.izquierda}</span>
      <span aria-hidden="true" className="titulo-der">{tituloFavoritos.derecha}</span>
    </h1>
  )
}
