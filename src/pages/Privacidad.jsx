import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap'
import { reducirMovimiento } from '../lib/animaciones'
import { marca, preRegistro } from '../data/sitio'
import { privacidad } from '../data/privacidad'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TituloApilado from '../components/TituloApilado'

// Sección "Aviso de privacidad" (por ahora, el texto de presentación del diseño).
// Animación: el título apilado aparece línea por línea; los párrafos, la frase
// azul y el bloque del video aparecen suavemente conforme se llega a ellos.

// Párrafo justificado con la última línea centrada, como en el diseño
function Parrafo({ fragmentos }) {
  return (
    <p className="aparecer text-justify hyphens-auto [text-align-last:center]">
      {fragmentos.map(({ texto, resaltado }, i) =>
        resaltado ? (
          <strong key={i} className="font-bold italic">
            {texto}
          </strong>
        ) : (
          <span key={i}>{texto}</span>
        ),
      )}
    </p>
  )
}

export default function Privacidad() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducirMovimiento()) return
      gsap
        .timeline({ delay: 0.15 })
        .from('.fade-suave', { autoAlpha: 0, duration: 0.6, ease: 'power1.out' })
        .from('h1 .anim-item', { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '<0.1')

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

  const { parrafosAntes, frase, parrafosDespues } = privacidad

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-x-hidden bg-crema">
      <Header className="fade-suave" />

      <main className="flex flex-col items-center pt-12">
        <TituloApilado lineas={preRegistro.titulo} titulo={marca} className="text-cafe" />

        <div className="mt-12 flex w-[80%] max-w-md flex-col gap-4 font-archivo text-[11.5px] leading-[1.3] tracking-[0.06em] text-cafe">
          {parrafosAntes.map((fragmentos, i) => (
            <Parrafo key={i} fragmentos={fragmentos} />
          ))}

          <p className="aparecer my-4 text-center text-[15px] tracking-normal text-tinta italic">
            {frase.normal} <strong className="font-bold">{frase.resaltado}</strong>
          </p>

          {parrafosDespues.map((fragmentos, i) => (
            <Parrafo key={i} fragmentos={fragmentos} />
          ))}
        </div>

        {/* Video: aún no existe. Bloque café como espacio reservado */}
        <div className="aparecer mt-16 aspect-[958/378] w-full bg-cafe" aria-hidden="true" />
      </main>

      <Footer className="fade-suave mt-10" />
    </div>
  )
}
