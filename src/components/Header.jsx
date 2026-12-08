import { Link } from 'react-router'
import { rutas } from '../data/rutas'

export default function Header({ className = '' }) {
  return (
    <header className={`flex items-start justify-between px-6 pt-7 ${className}`}>
      {/* Logo de dos líneas: "A" y "BUNDLE" se separan al ancho de "OF EVERYTHING" */}
      <Link to={rutas.inicio} aria-label="A Bundle of Everything" className="inline-grid text-[9px] leading-tight font-bold tracking-[0.06em] uppercase">
        <span className="flex justify-between" aria-hidden="true">
          <span>A</span>
          <span>Bundle</span>
        </span>
        <span aria-hidden="true">Of Everything</span>
      </Link>

      {/* Menú: pendiente definir su contenido */}
      <button type="button" aria-label="Abrir menú" className="-m-2 p-2">
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M0 1h14M0 5h14M0 9h14" />
        </svg>
      </button>
    </header>
  )
}
