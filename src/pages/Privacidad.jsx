import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { reducirMovimiento } from '../lib/animaciones'
import { marca, preRegistro } from '../data/sitio'
import { privacidad } from '../data/privacidad'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TituloApilado from '../components/TituloApilado'

// Página "Aviso de privacidad". Misma estructura que About (título apilado;
// en web, línea vertical y columna de texto a la derecha), pero el texto aún
// no existe: la columna queda vacía hasta llenar src/data/privacidad.js.
export default function Privacidad() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducirMovimiento()) return
      gsap
        .timeline({ delay: 0.15 })
        .from('.fade-suave', { autoAlpha: 0, duration: 0.6, ease: 'power1.out' })
        .from('h1 .anim-item', { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '<0.1')
        .from('.texto-aviso > *', { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, '-=0.3')
    },
    { scope: root },
  )

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-x-clip bg-crema">
      <Header className="fade-suave" />

      <main className="flex flex-1 flex-col items-center pt-12 pb-16 lg:grid lg:grid-cols-[calc(var(--d)*425)_1fr] lg:items-center lg:pt-[calc(var(--d)*40)] lg:pb-[calc(var(--d)*50)]">
        <TituloApilado
          lineas={preRegistro.titulo}
          titulo={marca}
          claseItalica="font-light"
          className="font-archivo font-medium text-cafe lg:ml-[calc(var(--d)*147)] lg:justify-self-start lg:gap-y-[calc(var(--d)*12)] lg:text-[calc(var(--d)*27)]"
        />

        <section
          aria-label={privacidad.titulo}
          className="texto-aviso mt-12 flex w-[80%] max-w-md flex-col gap-4 font-archivo text-[11.5px] leading-[1.3] tracking-[0.06em] text-cafe lg:mt-0 lg:w-auto lg:max-w-none lg:justify-center lg:gap-[calc(var(--d)*16)] lg:self-stretch lg:border-l lg:border-cafe lg:pr-[calc(var(--d)*120)] lg:pl-[calc(var(--d)*125)] lg:text-[calc(var(--d)*12.5)] lg:min-h-[calc(var(--d)*470)]"
        >
          <h2 className="sr-only">{privacidad.titulo}</h2>
          {privacidad.parrafos.map((parrafo, i) => (
            <p key={i} className="text-justify hyphens-auto">
              {parrafo}
            </p>
          ))}
        </section>
      </main>

      <Footer className="fade-suave" />
    </div>
  )
}
