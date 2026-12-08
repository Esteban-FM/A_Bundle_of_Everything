import { useEffect, useEffectEvent, useLayoutEffect, useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { animarLittleThings, crearEstampado, reducirMovimiento } from '../lib/animaciones'
import { colecciones as textos } from '../data/colecciones'
import FundaColeccion from './FundaColeccion'

// Carrusel horizontal de colecciones. Usa el scroll nativo del navegador con
// "snap": se desliza con el dedo, con inercia, y cada funda se acomoda al
// centro. Las vecinas se asoman por los lados.
// Medidas en vw (ancho de pantalla): funda 69vw, separación 5vw, márgenes 15.5vw.
//
// Al entrar arranca en la funda de en medio (con 20 → la 11), para que haya
// colecciones a ambos lados y se note que se puede deslizar hacia los dos.
// SOLO esa funda se anima (palabras + sellos); las demás ya se muestran
// completas, para que la presentación sea ligera.
// `activo`: el carrusel ya terminó de entrar y puede animar la funda inicial.
//
// Efecto "coverflow": la funda del centro va a tamaño completo y las vecinas
// se encogen (ESCALA_LATERAL) y se acercan a ella. El tamaño cambia poco a poco
// siguiendo el dedo: la que se acerca al centro crece y la que se va se encoge.
const ESCALA_LATERAL = 0.78

// Inactividad: si nadie toca ni desliza durante ESPERA_INACTIVIDAD, la tarjeta
// de la funda central se asoma como si quisiera salir del sobre. Mientras siga
// la inactividad se repite; cualquier toque o deslizamiento la regresa.
const ESPERA_INACTIVIDAD = 4500 // milisegundos

// Nota: un contenedor con scroll horizontal recorta también arriba y abajo.
// Por eso el carrusel lleva relleno vertical (py-16) compensado con margen
// negativo (-my-16): da 64px de aire para que la tarjeta suba sin cortarse
// y la página queda igual que antes.

// `onAbrir({ persona, color, tarjeta, sobre })`: se tocó la tarjeta central.
// Si se toca una vecina, primero se desliza al centro.
// `pausado`: no animar por inactividad (p. ej. mientras hay una tarjeta abierta).
export default function CarruselColecciones({ items, activo, pausado = false, onAbrir }) {
  const pista = useRef(null)
  const indiceInicial = Math.floor(items.length / 2)

  // Tamaño y posición de cada funda según su distancia al centro
  const actualizarCoverflow = () => {
    const contenedor = pista.current
    if (!contenedor) return
    const centro = contenedor.scrollLeft + contenedor.clientWidth / 2
    for (const diapositiva of contenedor.children) {
      const ancho = diapositiva.offsetWidth
      const paso = ancho + parseFloat(getComputedStyle(contenedor).columnGap)
      // 0 = al centro, 1 = una posición a un lado (se limita a 1)
      const distancia = (diapositiva.offsetLeft + ancho / 2 - centro) / paso
      const cercania = Math.min(Math.abs(distancia), 1)
      const escala = 1 - (1 - ESCALA_LATERAL) * cercania
      // Al encogerse, se acerca al centro para no dejar un hueco grande
      const acercar = -Math.sign(distancia) * ((1 - escala) * ancho) / 2
      diapositiva.style.transform = `translateX(${acercar}px) scale(${escala})`
    }
  }

  // Antes de que se pinte la página: centrar la funda inicial y aplicar tamaños
  useLayoutEffect(() => {
    const contenedor = pista.current
    const diapositiva = contenedor?.querySelector('.diapositiva-inicial')
    if (!diapositiva) return
    contenedor.scrollLeft = diapositiva.offsetLeft - (contenedor.clientWidth - diapositiva.offsetWidth) / 2
    actualizarCoverflow()
  }, [items.length])

  // Recalcular mientras se desliza (una vez por cuadro) y si cambia el tamaño de pantalla
  const cuadroPendiente = useRef(0)
  const alDesplazar = () => {
    cancelAnimationFrame(cuadroPendiente.current)
    cuadroPendiente.current = requestAnimationFrame(actualizarCoverflow)
  }
  useEffect(() => {
    window.addEventListener('resize', alDesplazar)
    return () => {
      window.removeEventListener('resize', alDesplazar)
      cancelAnimationFrame(cuadroPendiente.current)
    }
  }, []) // solo usa refs, no necesita volver a registrarse

  // Diapositiva más cercana al centro del carrusel
  const diapositivaCentral = () => {
    const contenedor = pista.current
    const centro = contenedor.scrollLeft + contenedor.clientWidth / 2
    let mejor = null
    let distancia = Infinity
    for (const diapositiva of contenedor.children) {
      const d = Math.abs(diapositiva.offsetLeft + diapositiva.offsetWidth / 2 - centro)
      if (d < distancia) {
        distancia = d
        mejor = diapositiva
      }
    }
    return mejor
  }

  const { contextSafe } = useGSAP(
    () => {
      if (!activo) return
      const funda = pista.current.querySelector('.diapositiva-inicial')
      const palabras = funda.querySelector('.little-things')
      const sellos = [funda.querySelector('.sello-azul'), funda.querySelector('.sello-rojo')]

      if (reducirMovimiento()) {
        gsap.to([palabras, ...sellos], { autoAlpha: 1, duration: 0.4 })
        return
      }

      // Se crea primero (deja las palabras ocultas) y luego se muestra el contenedor
      const palabrasTl = animarLittleThings(palabras)
      gsap.set(palabras, { autoAlpha: 1 })

      gsap
        .timeline()
        .add(palabrasTl)
        // Sellos: primero el azul y enseguida el rojo, encimándose
        .add(crearEstampado(sellos[0], { escala: 2, giro: -18 }).play(), '-=0.6')
        .add(crearEstampado(sellos[1], { escala: 2, giro: 16 }).play(), '-=0.55')
    },
    { scope: pista, dependencies: [activo] },
  )

  // --- Tarjeta que se asoma tras un rato de inactividad ---
  const asomo = useRef(null)

  // contextSafe solo envuelve las funciones; las refs se leen al ejecutarlas
  // (cuando pasa el tiempo de inactividad o al tocar), no durante el render.
  // oxlint-disable-next-line react/refs
  const asomarTarjeta = contextSafe(() => {
    const tarjeta = diapositivaCentral()?.querySelector('.tarjeta-coleccion')
    if (!tarjeta) return
    asomo.current?.kill()
    asomo.current = gsap
      .timeline()
      // Primer tironcito, pequeño
      .to(tarjeta, { yPercent: -4, duration: 0.35, ease: 'power2.out' })
      .to(tarjeta, { yPercent: 0, duration: 0.3, ease: 'power2.in' })
      // Segundo, más decidido y con un ligero giro…
      .to(tarjeta, { yPercent: -9, rotation: -1.5, duration: 0.45, ease: 'power2.out' }, '+=0.12')
      // …y vuelve a caer al sobre con un pequeño rebote
      .to(tarjeta, { yPercent: 0, rotation: 0, duration: 0.7, ease: 'bounce.out' }, '+=0.15')
  })

  // oxlint-disable-next-line react/refs
  const regresarTarjeta = contextSafe(() => {
    const animacion = asomo.current
    if (!animacion?.isActive()) return
    animacion.kill()
    gsap.to(animacion.getChildren().map((t) => t.targets()).flat(), {
      yPercent: 0,
      rotation: 0,
      duration: 0.2,
      ease: 'power2.out',
      overwrite: true,
    })
  })

  const alQuedarInactivo = useEffectEvent(() => asomarTarjeta())
  const alInteractuar = useEffectEvent(() => regresarTarjeta())

  useEffect(() => {
    if (!activo || pausado || reducirMovimiento()) return
    const contenedor = pista.current
    let temporizador

    const programar = () => {
      clearTimeout(temporizador)
      temporizador = setTimeout(() => {
        alQuedarInactivo()
        programar() // mientras siga la inactividad, se repite
      }, ESPERA_INACTIVIDAD)
    }
    const reiniciar = () => {
      alInteractuar()
      programar()
    }

    const eventos = ['pointerdown', 'keydown', 'scroll']
    eventos.forEach((e) => window.addEventListener(e, reiniciar, { passive: true }))
    contenedor.addEventListener('scroll', reiniciar, { passive: true })
    programar()

    return () => {
      clearTimeout(temporizador)
      eventos.forEach((e) => window.removeEventListener(e, reiniciar))
      contenedor.removeEventListener('scroll', reiniciar)
    }
  }, [activo, pausado])

  // Tocar una tarjeta: si es la central se abre; si es una vecina, se centra.
  // (contextSafe solo envuelve la función; las refs se leen al tocar)
  // oxlint-disable-next-line react/refs
  const alTocarTarjeta = contextSafe((indice, tarjeta, sobre) => {
    const diapositiva = tarjeta.closest('[aria-roledescription=diapositiva]')
    if (diapositiva !== diapositivaCentral()) {
      diapositiva.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
      return
    }
    // Si se estaba asomando, regresa a su lugar antes de abrirse
    asomo.current?.kill()
    gsap.set(tarjeta, { yPercent: 0, rotation: 0 })
    onAbrir?.({
      persona: items[indice],
      color: textos.colores[indice % textos.colores.length],
      tarjeta,
      sobre,
    })
  })

  return (
    <div
      ref={pista}
      onScroll={alDesplazar}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Colecciones"
      className="-my-16 flex w-full snap-x snap-mandatory gap-[5vw] overflow-x-auto overscroll-x-contain px-[15.5vw] py-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map(({ id, nombre }, i) => (
        <div
          key={id}
          role="group"
          aria-roledescription="diapositiva"
          aria-label={`Favoritos de ${nombre}, ${i + 1} de ${items.length}`}
          className={`w-[69vw] max-w-md shrink-0 snap-center snap-always will-change-transform ${i === indiceInicial ? 'diapositiva-inicial' : ''}`}
        >
          <FundaColeccion
            nombre={nombre}
            color={textos.colores[i % textos.colores.length]}
            conEntrada={i === indiceInicial}
            onAbrir={(tarjeta, sobre) => alTocarTarjeta(i, tarjeta, sobre)}
          />
        </div>
      ))}
    </div>
  )
}
