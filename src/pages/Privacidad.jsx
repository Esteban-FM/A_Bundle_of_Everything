import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { reducirMovimiento } from '../lib/animaciones'
import { marca, preRegistro } from '../data/sitio'
import { privacidad } from '../data/privacidad'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TituloApilado from '../components/TituloApilado'

// Página "Aviso de privacidad". Misma estructura que About (título apilado;
// en web, línea vertical y columna de texto a la derecha). El texto vive en
// src/data/privacidad.js. Como el texto es largo, en web el título se queda
// fijo a la izquierda mientras se baja por el aviso.
export default function Privacidad() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducirMovimiento()) return
      gsap
        .timeline({ delay: 0.15 })
        .from('.fade-suave', { autoAlpha: 0, duration: 0.6, ease: 'power1.out' })
        .from('h1 .anim-item', { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '<0.1')
        .from('.texto-aviso > .entrada', { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, '-=0.3')
    },
    { scope: root },
  )

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-x-clip bg-crema">
      <Header className="fade-suave" />

      <main className="flex flex-1 flex-col items-center pt-12 pb-16 lg:grid lg:grid-cols-[calc(var(--d)*425)_1fr] lg:items-start lg:pt-[calc(var(--d)*40)] lg:pb-[calc(var(--d)*50)]">
        <TituloApilado
          lineas={preRegistro.titulo}
          titulo={marca}
          claseItalica="font-light"
          className="font-archivo font-medium text-cafe lg:sticky lg:top-[calc(var(--d)*60)] lg:ml-[calc(var(--d)*147)] lg:justify-self-start lg:gap-y-[calc(var(--d)*12)] lg:text-[calc(var(--d)*27)]"
        />

        <section
          aria-label={privacidad.titulo}
          className="texto-aviso mt-12 flex w-[80%] max-w-md flex-col gap-4 pb-4 font-archivo text-[11.5px] leading-[1.3] tracking-[0.06em] text-cafe lg:mt-0 lg:w-auto lg:max-w-none lg:gap-[calc(var(--d)*16)] lg:self-stretch lg:border-l lg:border-cafe lg:pr-[calc(var(--d)*120)] lg:pl-[calc(var(--d)*125)] lg:text-[calc(var(--d)*12.5)] lg:min-h-[calc(var(--d)*470)]"
        >
          <header className="entrada flex flex-col gap-1">
            <h2 className="font-medium uppercase">{privacidad.titulo}</h2>
            <p className="italic">{privacidad.actualizacion}</p>
          </header>
          <p className="entrada text-justify hyphens-auto">{privacidad.intro}</p>

          {privacidad.secciones.map((seccion) => (
            <section key={seccion.titulo} className="flex flex-col gap-2 lg:gap-[calc(var(--d)*8)]">
              <h3 className="mt-2 font-medium lg:mt-[calc(var(--d)*8)]">{seccion.titulo}</h3>
              {seccion.bloques.map((bloque, i) => (
                <Bloque key={i} bloque={bloque} />
              ))}
            </section>
          ))}

          <p className="mt-6 flex flex-col items-end gap-1 lg:mt-[calc(var(--d)*24)]">
            <span className="font-medium tracking-[0.15em]">{privacidad.firma.nombre}</span>
            <span className="italic">{privacidad.firma.lema}</span>
          </p>
        </section>
      </main>

      <Footer className="fade-suave" />
    </div>
  )
}

// Un bloque de una sección: párrafo, subtítulo o lista (ver src/data/privacidad.js)
function Bloque({ bloque }) {
  if (bloque.subtitulo) return <h4 className="mt-1 italic">{bloque.subtitulo}</h4>
  if (bloque.lista) {
    return (
      <ul className="flex list-disc flex-col gap-1 pl-4 marker:text-cafe/70 lg:pl-[calc(var(--d)*18)]">
        {bloque.lista.map((item) => (
          <li key={item} className="text-justify hyphens-auto">
            <ConEnlaces texto={item} />
          </li>
        ))}
      </ul>
    )
  }
  return (
    <p className="text-justify hyphens-auto">
      <ConEnlaces texto={bloque} />
    </p>
  )
}

// Convierte los correos del texto en enlaces mailto
const CORREO = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/
function ConEnlaces({ texto }) {
  return texto.split(CORREO).map((parte, i) =>
    i % 2 ? (
      <a key={i} href={`mailto:${parte}`} className="underline underline-offset-2">
        {parte}
      </a>
    ) : (
      parte
    ),
  )
}
