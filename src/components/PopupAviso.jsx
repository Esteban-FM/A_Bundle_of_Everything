import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { reducirMovimiento } from '../lib/animaciones'
import { guardarWhatsApp } from '../lib/respuestas'
import { registro } from '../data/registro'
import Boton from './Boton'
import { MensajeError } from './MensajeError'

// Tarjeta emergente después de "Compartir": pide el WhatsApp para avisar
// cuando haya nuevas respuestas.
// - Entra rodando desde la izquierda (rollIn) y sale rodando hacia la derecha.
// - Se cierra con la X, tocando fuera de la tarjeta o con la tecla Esc.
// - `onCerrar`: se cerró sin dejar número (X, fuera, Esc), al terminar la salida.
// - `onEnviado`: se guardó el número, al terminar la salida.
// - Si falla al guardar, muestra un mensaje y deja intentar de nuevo.
export default function PopupAviso({ abierto, nombre, coleccionId, onCerrar, onEnviado }) {
  const root = useRef(null)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState(null)
  const textos = registro.popup

  const { contextSafe } = useGSAP(
    () => {
      if (!abierto) return
      const suave = reducirMovimiento()
      gsap.fromTo('.popup-fondo', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 })
      gsap.fromTo(
        '.popup-tarjeta',
        suave ? { autoAlpha: 0 } : { autoAlpha: 0, xPercent: -140, rotation: -120 },
        {
          autoAlpha: 1,
          xPercent: 0,
          rotation: 0,
          duration: suave ? 0.4 : 0.9,
          ease: 'power3.out',
          // Al terminar de rodar, el cursor queda listo en el campo del número
          onComplete: () => root.current?.querySelector('input')?.focus({ preventScroll: true }),
        },
      )
    },
    { scope: root, dependencies: [abierto] },
  )

  // Animación de salida; `alTerminar` se ejecuta cuando la tarjeta ya salió
  const animarSalida = contextSafe((alTerminar) => {
    const suave = reducirMovimiento()
    gsap
      .timeline({ onComplete: alTerminar })
      .to(
        '.popup-tarjeta',
        suave
          ? { autoAlpha: 0, duration: 0.3 }
          : { autoAlpha: 0, xPercent: 140, rotation: 120, duration: 0.6, ease: 'power2.in' },
      )
      .to('.popup-fondo', { autoAlpha: 0, duration: 0.25 }, '-=0.15')
  })

  const cerrar = () => animarSalida(onCerrar)

  const cerrarConEsc = useEffectEvent(() => cerrar())

  // Esc para cerrar y sin scroll de la página de fondo mientras está abierto
  useEffect(() => {
    if (!abierto) return
    const alPresionar = (e) => e.key === 'Escape' && cerrarConEsc()
    document.addEventListener('keydown', alPresionar)
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', alPresionar)
      document.body.style.overflow = overflowAnterior
    }
  }, [abierto])

  async function avisarme(evento) {
    evento.preventDefault()
    const numero = new FormData(evento.currentTarget).get('whatsapp').replace(/\D/g, '')
    setEnviando(true)
    setError(null)
    try {
      // En modo prueba (?probar-popup) no se guarda el número
      if (nombre !== '(prueba)') await guardarWhatsApp({ numero, nombre, coleccionId })
      animarSalida(onEnviado)
    } catch (e) {
      setError(e.codigo === 'campos' ? 'whatsappCampos' : e.codigo === 'conexion' || e.codigo === 'limite' ? e.codigo : 'whatsappOtro')
    } finally {
      setEnviando(false)
    }
  }

  if (!abierto) return null

  return (
    <div ref={root} className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-5">
      {/* Fondo oscurecido: tocarlo cierra la tarjeta */}
      <div className="popup-fondo invisible absolute inset-0 bg-cafe/40" onClick={cerrar} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-titulo"
        aria-describedby="popup-descripcion"
        className="popup-tarjeta invisible relative w-full max-w-sm bg-azul-claro px-7 pt-10 pb-8"
      >
        <button
          type="button"
          onClick={cerrar}
          aria-label={textos.cerrar}
          className="absolute top-2 right-2 p-2.5 text-cafe"
        >
          <svg width="11" height="11" viewBox="0 0 11 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M1 1l9 9M10 1l-9 9" />
          </svg>
        </button>

        <h2 id="popup-titulo" className="text-center text-[22px] leading-tight text-tinta">
          <em className="font-bold">{textos.titulo.resaltado}</em> {textos.titulo.resto}
        </h2>

        <form onSubmit={avisarme} className="mt-5">
          <label htmlFor="whatsapp" id="popup-descripcion" className="block text-justify text-[12px] leading-snug text-cafe">
            {textos.descripcion}
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            // Entre 10 y 15 dígitos; se permiten espacios, guiones, paréntesis y "+"
            pattern="^\+?[\d\s\-\(\)]{10,20}$"
            placeholder={textos.placeholder}
            className="mt-3 h-11 w-full rounded-sm bg-white px-4 text-base tracking-wide text-cafe outline-none placeholder:text-arena focus-visible:ring-2 focus-visible:ring-cafe/40"
          />
          <MensajeError codigo={error} className="mt-3 text-center text-[11px]" />
          <div className="mt-6 flex justify-center">
            <Boton label={textos.boton} ocupado={enviando} className="px-8 text-[12px] tracking-[0.2em]" />
          </div>
        </form>
      </div>
    </div>
  )
}
