import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap'
import { reducirMovimiento } from '../lib/animaciones'
import { marca, preRegistro } from '../data/sitio'
import { about } from '../data/about'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TituloApilado from '../components/TituloApilado'

// Sección "About": presentación del proyecto. Se llega desde el menú
// (hamburguesa en celular, "About" arriba en web).
// Animación: el título apilado aparece línea por línea; los párrafos, la frase
// azul y el bloque del video aparecen suavemente conforme se llega a ellos.
// Web (lg): título a la izquierda, línea vertical y el texto a la derecha.
// El diseño web no muestra el bloque del video, así que ahí no va.

// Párrafo justificado con la última línea centrada, como en el diseño
function Parrafo({ fragmentos }) {
  return (
    <p className="aparecer text-justify hyphens-auto [text-align-last:center]">
      {fragmentos.map(({ texto, resaltado, web }, i) =>
        resaltado ? (
          <strong key={i} className="font-bold italic">
            {texto}
          </strong>
        ) : web ? (
          <span key={i}>
            <span className="lg:hidden">{texto}</span>
            <span className="hidden lg:inline">{web}</span>
          </span>
        ) : (
          <span key={i}>{texto}</span>
        ),
      )}
    </p>
  )
}

export default function About() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducirMovimiento()) return
      gsap
        .timeline({ delay: 0.15 })
        .from('.fade-suave', { autoAlpha: 0, duration: 0.6, ease: 'power1.out' })
        .from('h1 .anim-item:not(.linea-bundle, .linea-every)', { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '<0.1')
        // "BUNDLE" y "EVERY" giran en su lugar como una ruleta vertical: dan
        // dos vueltas hacia atrás sobre un eje horizontal y frenan al llegar
        .fromTo(
          '.linea-bundle, .linea-every',
          { rotationX: -720, autoAlpha: 0 },
          {
            rotationX: 0,
            autoAlpha: 1,
            transformPerspective: 400,
            transformOrigin: '50% 50% -0.6em', // eje detrás del texto: se siente como un cilindro
            duration: 1.8,
            stagger: 0.3,
            ease: 'power4.out',
          },
          '<0.15',
        )

      // Cada bloque aparece al entrar en pantalla (de abajo hacia arriba, suave)
      ScrollTrigger.batch('.aparecer', {
        start: 'top 92%',
        once: true,
        onEnter: (elementos) =>
          gsap.fromTo(
            elementos,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out', overwrite: true },
          ),
      })
      gsap.set('.aparecer', { autoAlpha: 0 })
    },
    { scope: root },
  )

  const { parrafosAntes, frase, parrafosDespues } = about

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-x-clip bg-crema">
      <Header className="fade-suave" />

      <main className="flex flex-col items-center pt-12 lg:grid lg:flex-1 lg:grid-cols-[calc(var(--d)*425)_1fr] lg:items-center lg:pt-[calc(var(--d)*40)] lg:pb-[calc(var(--d)*50)]">
        <TituloApilado
          lineas={preRegistro.titulo}
          titulo={marca}
          claseItalica="font-light" // "BUNDLE" en Archivo Light; lo demás en Archivo Medium
          className="font-archivo font-medium text-cafe lg:ml-[calc(var(--d)*147)] lg:justify-self-start lg:gap-y-[calc(var(--d)*12)] lg:text-[calc(var(--d)*27)]"
        />

        <div className="mt-12 flex w-[80%] max-w-md flex-col gap-4 font-archivo text-[11.5px] leading-[1.3] tracking-[0.06em] text-cafe lg:mt-0 lg:w-auto lg:max-w-none lg:justify-center lg:gap-[calc(var(--d)*16)] lg:self-stretch lg:border-l lg:border-cafe lg:pr-[calc(var(--d)*120)] lg:pl-[calc(var(--d)*125)] lg:text-[calc(var(--d)*12.5)] lg:min-h-[calc(var(--d)*470)]">
          {parrafosAntes.map((fragmentos, i) => (
            <Parrafo key={i} fragmentos={fragmentos} />
          ))}

          <p className="aparecer my-4 text-center text-[15px] tracking-normal text-tinta italic lg:my-[calc(var(--d)*14)] lg:text-[calc(var(--d)*19)]">
            {frase.normal} <strong className="font-bold">{frase.resaltado}</strong>
          </p>

          {parrafosDespues.map((fragmentos, i) => (
            <Parrafo key={i} fragmentos={fragmentos} />
          ))}
        </div>

        {/* Video: aún no existe. Bloque café como espacio reservado */}
        <div className="aparecer mt-16 aspect-[958/378] w-full bg-cafe lg:hidden" aria-hidden="true" />
      </main>

      <Footer className="fade-suave mt-10 lg:mt-0" />
    </div>
  )
}
