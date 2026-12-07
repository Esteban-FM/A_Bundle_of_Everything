import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { inicio, marca, preRegistro } from '../data/sitio'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Sello from '../components/Sello'
import TituloApilado from '../components/TituloApilado'
import TextoJustificado from '../components/TextoJustificado'
import IntroVideo from '../components/IntroVideo'

// Pantalla de Inicio → (fade al hacer scroll) → Pre-registro.
// La sección se queda fija mientras dura el scroll de la transición.
export default function Inicio() {
  const root = useRef(null)

  useGSAP(
    () => {
      // Entrada al cargar la página
      gsap.from('.intro-item', { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.15, ease: 'power2.out' })

      // Transición ligada al scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.6,
          snap: { snapTo: 1, duration: { min: 0.2, max: 0.6 }, ease: 'power1.inOut' },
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
        <IntroVideo className="intro-item aspect-[384/471] w-[60%] max-w-80" />
        <p className="intro-item text-[11px] tracking-[0.32em] uppercase">{inicio.lema}</p>
      </div>

      {/* Capa 2: Pre-registro (oculta hasta el scroll) */}
      <div className="capa-registro invisible absolute inset-0 flex flex-col opacity-0">
        <Header className="anim-item" />
        <Sello className="anim-item absolute top-[16%] -right-[3%] w-[30%] max-w-40 -rotate-6" />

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
