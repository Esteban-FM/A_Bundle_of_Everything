import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { inicio, marca, preRegistro } from '../data/sitio'
import Footer from '../components/Footer'
import Header from '../components/Header'
import selloUrl from '../assets/Svg/Sello_1.svg'
import TituloApilado from '../components/TituloApilado'
import TextoJustificado from '../components/TextoJustificado'
import IntroVideo from '../components/IntroVideo'
import animPrincipal from '../assets/Video/Anim_P.mov'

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
      // Entrada al cargar la página
      gsap.from('.intro-item', { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.15, ease: 'power2.out' })

      // Sello: se estampa cuando el Pre-registro terminó de aparecer.
      // Va aparte del scrub para que el "golpe" siempre tenga la misma fuerza.
      const sello = root.current.querySelector('.sello')
      const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const estampar = gsap.timeline({ paused: true })
      if (reducirMovimiento) {
        estampar.fromTo(sello, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
      } else {
        estampar
          // Cae desde arriba: grande, girado y transparente
          .fromTo(
            sello,
            { autoAlpha: 0, scale: 2.4, rotation: -22, y: -40 },
            { autoAlpha: 1, scale: 1, rotation: 0, y: 0, duration: 0.38, ease: 'power4.in' },
          )
          // Impacto: se aplasta un poco y rebota a su tamaño
          .to(sello, { scale: 0.94, duration: 0.07, ease: 'power1.out' })
          .to(sello, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.45)' })
      }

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
      <div className="capa-intro absolute inset-0 flex flex-col items-center justify-center gap-14 pb-16">
        {/* Tamaño del video: w-[..%] = ancho en el celular; max-w-.. = tope en pantallas grandes */}
        <IntroVideo src={animPrincipal} className="intro-item aspect-[384/471] w-[75%] max-w-100" />
        <p className="intro-item text-[11px] tracking-[0.32em] uppercase">{inicio.lema}</p>
      </div>

      {/* Capa 2: Pre-registro (oculta hasta el scroll) */}
      <div className="capa-registro invisible absolute inset-0 flex flex-col opacity-0">
        <Header className="anim-item" />
        {/* Sello: no forma parte del fade; se estampa al final (ver useGSAP) */}
        <img
          src={selloUrl}
          alt=""
          className="sello pointer-events-none absolute top-[15%] -right-[3%] z-10 w-[37%] max-w-48 select-none"
        />

        <div className="flex flex-1 flex-col items-center justify-center gap-12 pb-16">
          <TituloApilado lineas={preRegistro.titulo} titulo={marca} />

          <TextoJustificado
            lineas={preRegistro.descripcion}
            className="anim-item w-[60%] max-w-72 text-[9px] font-bold tracking-[0.42em] uppercase"
          />

          <div className="anim-item flex w-[48%] max-w-60 flex-col gap-3">
            {preRegistro.botones.map(({ label, href, variante }) => (
              <a
                key={label}
                href={href}
                className={`rounded-full py-3 text-center text-[9px] tracking-[0.14em] text-crema uppercase ${
                  variante === 'claro' ? 'bg-cafe-claro' : 'bg-cafe'
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Pie fijo, igual en ambas pantallas */}
      <Footer className="intro-item absolute inset-x-0 bottom-0" />
    </section>
  )
}
