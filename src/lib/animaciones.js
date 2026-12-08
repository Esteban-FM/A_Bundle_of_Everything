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

// Entrada del título "FAVORITOS DEL  2026": la parte izquierda llega desde la
// izquierda y el año desde la derecha, al mismo tiempo.
// Se agrega a un timeline existente en la posición indicada.
export function animarTituloFavoritos(tl, posicion = '<') {
  return tl
    .from('.titulo-izq', { autoAlpha: 0, x: -60, duration: 0.9, ease: 'power3.out' }, posicion)
    .from('.titulo-der', { autoAlpha: 0, x: 60, duration: 0.9, ease: 'power3.out' }, '<')
}

// Animación de "little things / worth (sharing)" (componente EncabezadoTarjeta)
// dentro de `contenedor`. Cada palabra tiene su propio efecto y al final se
// dibuja a mano el óvalo de "sharing". Devuelve un timeline para encadenarlo.
// Ojo: al crearse deja las palabras ocultas hasta que se reproduce.
export function animarLittleThings(contenedor) {
  const q = gsap.utils.selector(contenedor)
  return (
    gsap
      .timeline()
      // "little": letras que brincan una por una
      .from(q('.palabra-little .letra'), { autoAlpha: 0, y: -10, duration: 0.45, stagger: 0.05, ease: 'back.out(3)' })
      // "things": letras que se voltean hacia abajo
      .from(
        q('.palabra-things .letra'),
        { autoAlpha: 0, rotationX: -90, transformOrigin: '50% 0%', duration: 0.5, stagger: 0.05, ease: 'power2.out' },
        '<0.2',
      )
      // "worth": se revela de izquierda a derecha, como escrita
      .fromTo(
        q('.palabra-worth'),
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'power1.inOut' },
        '<0.25',
      )
      // "sharing": entra inclinada y se endereza
      .from(q('.palabra-sharing'), { autoAlpha: 0, x: -6, skewX: -25, duration: 0.5, ease: 'power2.out' }, '<0.3')
      // Óvalo dibujado a mano (más rápido a media vuelta, como un trazo real)
      .from(q('.ovalo-trazo'), { drawSVG: '0%', duration: 0.9, ease: 'power2.inOut' }, '-=0.1')
  )
}
