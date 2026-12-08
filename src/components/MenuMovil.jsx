import { useEffect, useEffectEvent, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { gsap, useGSAP } from '../lib/gsap'
import { reducirMovimiento } from '../lib/animaciones'
import { menuMovil } from '../data/sitio'
import { rutas } from '../data/rutas'

// Menú hamburguesa del celular: pantalla completa color crema con los enlaces
// grandes. Entra con un fundido y los enlaces suben uno por uno.
// Se cierra con la X, con Esc o al elegir un enlace.
// Va en un "portal" (directo en <body>) para que ninguna animación de la
// página lo recorte o lo mueva.
export default function MenuMovil({ onCerrar }) {
  const root = useRef(null)
  const salida = useRef(null)

  useGSAP(
    () => {
      root.current.querySelector('.boton-cerrar').focus()
      if (reducirMovimiento()) {
        gsap.from(root.current, { autoAlpha: 0, duration: 0.25 })
        return
      }
      gsap
        .timeline()
        .from(root.current, { autoAlpha: 0, duration: 0.3, ease: 'power1.out' })
        .from('.item-menu', { autoAlpha: 0, y: 24, duration: 0.5, stagger: 0.07, ease: 'power3.out' }, '-=0.1')
    },
    { scope: root },
  )

  // Cierre con un fundido corto; después avisa al encabezado
  const cerrar = () => {
    if (salida.current) return
    salida.current = gsap.to(root.current, {
      autoAlpha: 0,
      duration: reducirMovimiento() ? 0.1 : 0.25,
      ease: 'power1.in',
      onComplete: onCerrar,
    })
  }

  // Esc para cerrar y sin scroll de la página de fondo mientras está abierto
  const cerrarConEsc = useEffectEvent(() => cerrar())
  useEffect(() => {
    const alPresionar = (e) => e.key === 'Escape' && cerrarConEsc()
    document.addEventListener('keydown', alPresionar)
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', alPresionar)
      document.body.style.overflow = overflowAnterior
      salida.current?.kill()
    }
  }, [])

  return createPortal(
    <div
      ref={root}
      id="menu-movil"
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      className="fixed inset-0 z-[60] flex flex-col bg-crema px-6 pt-7 pb-10 text-cafe lg:hidden"
    >
      <div className="flex items-start justify-between">
        {/* Mismo logo que el encabezado, para que no "brinque" al abrir */}
        <Link
          to={rutas.inicio}
          onClick={cerrar}
          aria-label="A Bundle of Everything"
          className="inline-grid text-[9px] leading-tight font-bold tracking-[0.06em] uppercase"
        >
          <span className="flex justify-between" aria-hidden="true">
            <span>A</span>
            <span>Bundle</span>
          </span>
          <span aria-hidden="true">Of Everything</span>
        </Link>
        <button type="button" onClick={cerrar} aria-label="Cerrar menú" className="boton-cerrar -m-2 p-2">
          <svg width="13" height="13" viewBox="0 0 11 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M1 1l9 9M10 1l-9 9" />
          </svg>
        </button>
      </div>

      <nav aria-label="Menú" className="flex flex-1 flex-col items-center justify-center gap-9">
        {menuMovil.map(({ label, href, habilitado, externo }) => {
          const estilo = 'item-menu text-[20px] tracking-[0.3em] uppercase'
          if (!habilitado) {
            return (
              <span key={label} aria-disabled="true" className={`${estilo} opacity-35`}>
                {label}
              </span>
            )
          }
          return externo ? (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" onClick={cerrar} className={estilo}>
              {label}
            </a>
          ) : (
            <Link key={label} to={href} onClick={cerrar} className={estilo}>
              {label}
            </Link>
          )
        })}
      </nav>
    </div>,
    document.body,
  )
}
