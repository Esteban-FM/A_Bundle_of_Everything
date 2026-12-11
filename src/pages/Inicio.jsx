import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { crearEstampado, reducirMovimiento } from '../lib/animaciones'
import { inicio, marca, preRegistro } from '../data/sitio'
import Footer from '../components/Footer'
import Header from '../components/Header'
import selloUrl from '../assets/Svg/Sello_1.svg'
import TituloApilado from '../components/TituloApilado'
import TextoJustificado from '../components/TextoJustificado'
import IntroVideo from '../components/IntroVideo'
import Boton from '../components/Boton'
import animPrincipal from '../assets/Video/animacionpp.mp4'

// Pantalla de Inicio → (fade al hacer scroll) → Pre-registro.
// La sección se queda fija mientras dura el scroll de la transición.

// Ajustes de la transición (para afinar en el celular):
// - RECORRIDO: cuánto hay que deslizar para completar el cambio de pantalla
//   (100% = una pantalla completa; menos = basta un deslizamiento más corto).
// - SELLO_CAE_EN: en qué punto de la transición cae el sello (0 = inicio, 1 = final).
const RECORRIDO = '60%'
const SELLO_CAE_EN = 0.85
export default function Inicio() {
  const root = useRef(null)

  useGSAP(
    () => {
      // Entrada al cargar la página. "A BUNDLE OF EVERYTHING" espera a que
      // aparezca todo lo demás y luego entra palabra por palabra con un
      // fundido desfasado (en celular y en web).
      gsap
        .timeline()
        .from('.intro-item:not(.intro-lema)', { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.15, ease: 'power2.out' })
        .from(
          '.palabra-lema',
          reducirMovimiento()
            ? { autoAlpha: 0, duration: 0.6 }
            : { autoAlpha: 0, y: 10, filter: 'blur(4px)', duration: 0.8, stagger: 0.3, ease: 'power2.out' },
          '+=0.15',
        )

      // Sello: se estampa cuando el Pre-registro terminó de aparecer.
      // Va aparte del scrub para que el "golpe" siempre tenga la misma fuerza.
      // El efecto está en src/lib/animaciones.js (se reutiliza en Registro).
      const sello = root.current.querySelector('.sello')
      const estampar = crearEstampado(sello)

      let estampado = false
      const actualizarSello = (progreso) => {
        if (!estampado && progreso >= SELLO_CAE_EN) {
          estampado = true
          estampar.restart()
        } else if (estampado && progreso < SELLO_CAE_EN - 0.35) {
          estampado = false
          estampar.pause()
          gsap.to(sello, { autoAlpha: 0, duration: 0.2, overwrite: true })
        }
      }

      // Transición ligada al scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: `+=${RECORRIDO}`,
          pin: true,
          scrub: 0.6,
        },
        // Se usa el avance de la animación (no del dedo), que llega a 1
        // cuando el Pre-registro ya terminó de aparecer.
        onUpdate() {
          actualizarSello(this.progress())
        },
      })

      tl.to('.capa-intro', { autoAlpha: 0, y: -24, ease: 'none' })
        .set('.capa-registro', { autoAlpha: 1 })
        .from('.capa-registro .anim-item', { autoAlpha: 0, y: 20, stagger: 0.06, ease: 'power1.out' }, '<0.1')
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-svh overflow-hidden bg-crema">
      {/* Capa 1: Inicio */}
      <div className="capa-intro absolute inset-0 flex flex-col items-center justify-center gap-14 pb-16 lg:justify-start lg:gap-[calc(var(--d)*30)] lg:pt-[calc(var(--d)*125)] lg:pb-0">
        {/* Tamaño del video: w-[..%] = ancho en el celular; max-w-.. = tope en pantallas grandes */}
        {/* Mismo video en celular y web (es vertical, 1156 × 1402).
            Celular: 75% del ancho. Web: 420px de alto (del diseño web), el
            ancho sale de la proporción del video */}
        <IntroVideo
          src={animPrincipal}
          className="intro-item aspect-[1156/1402] w-[75%] max-w-100 lg:h-[calc(var(--d)*420)] lg:w-auto lg:max-w-none"
        />
        {/* Cada palabra va en su propio span para el fundido desfasado */}
        <p
          aria-label={inicio.lema}
          className="intro-item intro-lema font-archivo text-[11px] font-medium tracking-[0.32em] uppercase lg:text-[calc(var(--d)*27)] lg:tracking-[0.3em]"
        >
          {inicio.lema.split(' ').map((palabra, i) => (
            <span key={i} aria-hidden="true">
              {i > 0 && ' '}
              <span className="palabra-lema inline-block">{palabra}</span>
            </span>
          ))}
        </p>
      </div>

      {/* Capa 2: Pre-registro (oculta hasta el scroll) */}
      <div className="capa-registro invisible absolute inset-0 flex flex-col opacity-0">
        {/* En web el encabezado está fijo arriba (ver abajo), igual en ambas pantallas */}
        <div className="anim-item lg:hidden">
          <Header />
        </div>
        {/* Sello: no forma parte del fade; se estampa al final (ver useGSAP) */}
        <img
          src={selloUrl}
          alt=""
          className="sello pointer-events-none absolute top-[15%] -right-[3%] z-10 w-[37%] max-w-48 select-none lg:top-[63%] lg:right-[calc(var(--d)*30)] lg:w-[calc(var(--d)*150)] lg:max-w-none"
        />

        {/* Celular: todo en una columna. Web: título a la izquierda, línea
            vertical, y texto + botones a la derecha */}
        <div className="flex flex-1 flex-col items-center justify-center gap-12 pb-16 lg:grid lg:grid-cols-[calc(var(--d)*425)_1fr] lg:items-center lg:gap-0 lg:pt-[calc(var(--d)*100)] lg:pb-[calc(var(--d)*40)]">
          <div className="lg:flex lg:justify-start lg:pl-[calc(var(--d)*147)]">
            {/* Archivo Medium; "BUNDLE" en Archivo Light */}
            <TituloApilado
              lineas={preRegistro.titulo}
              titulo={marca}
              className="font-archivo font-medium lg:gap-y-[calc(var(--d)*12)] lg:text-[calc(var(--d)*27)]"
              claseItalica="font-light"
            />
          </div>

          <div className="contents lg:flex lg:h-[calc(var(--d)*467)] lg:w-max lg:flex-col lg:items-center lg:justify-center lg:gap-[calc(var(--d)*58)] lg:border-l lg:border-cafe lg:pl-[calc(var(--d)*139)]">
            <TextoJustificado
              lineas={preRegistro.descripcion}
              className="anim-item w-[60%] max-w-72 font-archivo text-[9px] font-medium tracking-[0.42em] uppercase lg:w-[calc(var(--d)*423)] lg:max-w-none lg:gap-y-[calc(var(--d)*15)] lg:text-[calc(var(--d)*13.5)]"
            />

            <div className="anim-item flex w-[54%] max-w-64 flex-col gap-3 lg:w-[calc(var(--d)*350)] lg:max-w-none lg:gap-[calc(var(--d)*19)]">
              {preRegistro.botones.map((boton) => (
                <Boton
                  key={boton.label}
                  {...boton}
                  className="py-2.5! lg:py-[calc(var(--d)*14)]! lg:text-[calc(var(--d)*14)] lg:tracking-[0.08em]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Web: encabezado fijo, igual en ambas pantallas */}
      <div className="intro-item absolute inset-x-0 top-0 z-10 hidden lg:block">
        <Header />
      </div>

      {/* Pie fijo, igual en ambas pantallas */}
      <Footer className="intro-item absolute inset-x-0 bottom-0" />
    </section>
  )
}
