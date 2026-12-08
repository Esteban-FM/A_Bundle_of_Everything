import { useRef, useState } from 'react'
import { Link } from 'react-router'
import MenuMovil from './MenuMovil'
import { rutas } from '../data/rutas'
import { menu } from '../data/sitio'

// Celular: logo + menú hamburguesa. Web (lg): logo + enlaces About / Favoritos 2026.
export default function Header({ className = '' }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const hamburguesa = useRef(null)
  // Al cerrar, el foco regresa al botón que abrió el menú
  const cerrarMenu = () => {
    setMenuAbierto(false)
    hamburguesa.current?.focus({ preventScroll: true })
  }

  return (
    <header
      className={`flex items-start justify-between px-6 pt-7 lg:px-[calc(var(--d)*82)] lg:pt-[calc(var(--d)*52)] ${className}`}
    >
      {/* Logo de dos líneas: "A" y "BUNDLE" se separan al ancho de "OF EVERYTHING" */}
      <Link
        to={rutas.inicio}
        aria-label="A Bundle of Everything"
        className="inline-grid text-[9px] leading-tight font-bold tracking-[0.06em] uppercase lg:text-[calc(var(--d)*11)]"
      >
        <span className="flex justify-between" aria-hidden="true">
          <span>A</span>
          <span>Bundle</span>
        </span>
        <span aria-hidden="true">Of Everything</span>
      </Link>

      {/* Menú en web */}
      <nav aria-label="Principal" className="hidden gap-[calc(var(--d)*46)] text-[calc(var(--d)*11)] font-bold tracking-[0.08em] uppercase lg:flex">
        {menu.map(({ label, href, habilitado, fuenteWeb = '' }) =>
          habilitado ? (
            <Link key={label} to={href} className={`transition-opacity hover:opacity-60 ${fuenteWeb}`}>
              {label}
            </Link>
          ) : (
            <span key={label} aria-disabled="true" className={`cursor-not-allowed opacity-40 ${fuenteWeb}`}>
              {label}
            </span>
          ),
        )}
      </nav>

      {/* Menú hamburguesa en celular */}
      <button
        ref={hamburguesa}
        type="button"
        aria-label="Abrir menú"
        aria-expanded={menuAbierto}
        aria-controls="menu-movil"
        onClick={() => setMenuAbierto(true)}
        className="-m-2 p-2 lg:hidden"
      >
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M0 1h14M0 5h14M0 9h14" />
        </svg>
      </button>
      {menuAbierto && <MenuMovil onCerrar={cerrarMenu} />}
    </header>
  )
}
