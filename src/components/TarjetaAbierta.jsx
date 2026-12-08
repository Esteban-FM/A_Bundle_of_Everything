import { useEffect, useEffectEvent, useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { reducirMovimiento } from '../lib/animaciones'
import TarjetaInfo from './TarjetaInfo'

// Vista de una tarjeta abierta con todas sus respuestas.
//
// Animación al abrir (la hace una copia grande de la tarjeta, que vive fuera
// del carrusel para que nada la corte; la del carrusel se oculta mientras):
//  1. Sube y sale del sobre: se recorta justo en el borde del sobre, así que
//     parece que sale de él.
//  2. Viene hacia el frente: crece hasta su tamaño completo y se descubre entera.
//  3. Aparecen las respuestas renglón por renglón y la X.
// El resto de la página (`atenuar`) se desvanece un poco.
// Al cerrar (X, tocar fuera o Esc) hace el mismo camino al revés y la tarjeta
// vuelve a entrar al sobre; al terminar llama a `onCerrado`.
export default function TarjetaAbierta({ persona, color, tarjeta, sobre, atenuar = [], onCerrado }) {
  const root = useRef(null)
  const animacion = useRef(null)

  const { contextSafe } = useGSAP(
    () => {
      const carta = root.current.querySelector('.carta')
      const filas = root.current.querySelectorAll('.fila-info')
      // Los renglones aparecen con las respuestas: la tarjeta del carrusel no
      // los tiene, así que al cambiar de una a otra no "aparecen de golpe"
      const renglones = root.current.querySelector('.renglones')
      const cerrar = root.current.querySelector('.boton-cerrar')

      if (reducirMovimiento()) {
        animacion.current = gsap
          .timeline({ onReverseComplete: onCerrado })
          .to(atenuar, { opacity: 0.25, duration: 0.3 }, 0)
          .set(tarjeta, { autoAlpha: 0 }, 0)
          .from([carta, cerrar], { autoAlpha: 0, duration: 0.4 }, 0)
        cerrar.focus()
        return
      }

      // Medidas: dónde está la tarjeta en el carrusel y dónde termina abierta
      const inicio = tarjeta.getBoundingClientRect()
      const final = carta.getBoundingClientRect()
      const bordeSobre = sobre.getBoundingClientRect().top
      const escala = inicio.width / final.width
      const subida = inicio.height * 0.35 // cuánto sale del sobre antes de venir al frente
      // Recorte inferior (en %) para que solo se vea lo que está por encima del
      // sobre cuando la tarjeta tiene su borde de arriba en `arriba`
      const recorteEn = (arriba) => {
        const visible = (bordeSobre - arriba) / (final.height * escala)
        return `inset(0% 0% ${Math.min(Math.max(100 - visible * 100, 0), 100)}% 0%)`
      }

      // La carta grande toma el lugar exacto de la tarjeta del carrusel. Vive
      // fuera del carrusel, así que puede subir sin que nada la corte.
      gsap.set(carta, {
        x: inicio.left - final.left,
        y: inicio.top - final.top,
        scale: escala,
        transformOrigin: '0 0',
        clipPath: recorteEn(inicio.top),
      })
      gsap.set([filas, cerrar, renglones], { autoAlpha: 0 })

      animacion.current = gsap
        .timeline({ onReverseComplete: onCerrado })
        .set(tarjeta, { autoAlpha: 0 }, 0)
        .to(atenuar, { opacity: 0.25, duration: 0.6, ease: 'power1.out' }, 0)
        // 1. Sube y sale del sobre (el recorte sigue al borde del sobre)
        .to(carta, {
          y: inicio.top - subida - final.top,
          clipPath: recorteEn(inicio.top - subida),
          duration: 0.45,
          ease: 'power2.out',
        }, 0)
        // 2. Viene al frente hasta su tamaño completo
        .to(carta, {
          x: 0,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.8,
          ease: 'power3.inOut',
        })
        // 3. Renglones, respuestas renglón por renglón y la X
        .to(renglones, { autoAlpha: 1, duration: 0.4, ease: 'power1.out' }, '-=0.2')
        .to(filas, { autoAlpha: 1, duration: 0.35, stagger: 0.05, ease: 'power1.out' }, '-=0.1')
        .to(cerrar, { autoAlpha: 1, duration: 0.3 }, '<')
        .call(() => cerrar.focus({ preventScroll: true }))
    },
    { scope: root },
  )

  // Cerrar: el mismo camino al revés, un poco más rápido.
  // (contextSafe solo envuelve la función; la ref se lee al cerrar, no al dibujar)
  // oxlint-disable-next-line react/refs
  const cerrar = contextSafe(() => {
    const tl = animacion.current
    if (!tl || tl.reversed()) return
    tl.timeScale(1.4).reverse()
  })

  // Esc para cerrar y sin scroll de la página de fondo mientras está abierta
  const cerrarConEsc = useEffectEvent(() => cerrar())
  useEffect(() => {
    const alPresionar = (e) => e.key === 'Escape' && cerrarConEsc()
    document.addEventListener('keydown', alPresionar)
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', alPresionar)
      document.body.style.overflow = overflowAnterior
      tarjeta?.focus({ preventScroll: true }) // el foco regresa a la tarjeta del carrusel
    }
  }, [tarjeta])

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={`Favoritos de ${persona.nombre}`}
      onClick={(e) => e.target === e.currentTarget && cerrar()}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain"
    >
      <div className="pointer-events-none flex min-h-full justify-center pt-[19svh] pb-16 lg:pt-[calc(var(--d)*110)]" onClick={cerrar}>
        {/* 96vw: casi de orilla a orilla, para que se lea cómodo en el celular */}
        <div className="pointer-events-auto relative h-max w-[96vw] max-w-lg lg:w-[calc(var(--d)*520)] lg:max-w-none" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={cerrar}
            aria-label="Cerrar"
            className="boton-cerrar absolute -top-10 right-0 p-2.5 text-cafe"
          >
            <svg width="13" height="13" viewBox="0 0 11 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M1 1l9 9M10 1l-9 9" />
            </svg>
          </button>
          <TarjetaInfo
            nombre={persona.nombre}
            color={color}
            respuestas={persona.respuestas}
            className="carta will-change-transform"
          />
        </div>
      </div>
    </div>
  )
}
