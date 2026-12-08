import { gsap } from './gsap'

export const reducirMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Efecto "estampado": el elemento cae desde arriba (grande, girado y
// transparente), golpea, se aplasta un poco y rebota a su tamaño.
// Devuelve un timeline en pausa para que cada página decida cuándo lanzarlo.
// Si el usuario pidió reducir movimiento, solo aparece con un fundido.
export function crearEstampado(elemento, { escala = 2.4, giro = -22, y = -40, golpe = 0.94 } = {}) {
  const tl = gsap.timeline({ paused: true })

  if (reducirMovimiento()) {
    return tl.fromTo(elemento, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
  }

  return tl
    .fromTo(
      elemento,
      { autoAlpha: 0, scale: escala, rotation: giro, y },
      { autoAlpha: 1, scale: 1, rotation: 0, y: 0, duration: 0.38, ease: 'power4.in' },
    )
    .to(elemento, { scale: golpe, duration: 0.07, ease: 'power1.out' })
    .to(elemento, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.45)' })
}
