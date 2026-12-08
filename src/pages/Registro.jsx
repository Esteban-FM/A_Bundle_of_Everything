import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { reducirMovimiento } from '../lib/animaciones'
import { guardarRespuesta } from '../lib/respuestas'
import { registro } from '../data/registro'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Boton from '../components/Boton'
import EncabezadoTarjeta from '../components/EncabezadoTarjeta'

// Página "Crear mi colección": formulario en una tarjeta.
// Animación de entrada: "Favoritos del" entra desde la izquierda, "2026" desde
// la derecha, la tarjeta cae suave y luego cada palabra del encabezado aparece
// con su propio efecto; al final se dibuja el óvalo de "sharing".
export default function Registro() {
  const root = useRef(null)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useGSAP(
    () => {
      if (reducirMovimiento()) {
        gsap.from('.fade-suave, .titulo-izq, .titulo-der, .tarjeta, .boton-enviar', {
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.1,
        })
        return
      }

      gsap
        .timeline({ delay: 0.15 })
        // Encabezado, pie y título
        .from('.fade-suave', { autoAlpha: 0, duration: 0.6, ease: 'power1.out' })
        .from('.titulo-izq', { autoAlpha: 0, x: -60, duration: 0.9, ease: 'power3.out' }, '<')
        .from('.titulo-der', { autoAlpha: 0, x: 60, duration: 0.9, ease: 'power3.out' }, '<')

        // Tarjeta: cae suave con un ligero giro y se asienta
        .from('.tarjeta', { autoAlpha: 0, y: -50, rotation: -5, scale: 1.06, duration: 1.1, ease: 'power3.out' }, '-=0.3')
        // El papel amarillo se acomoda un instante después, como empujado
        .from('.papel', { rotation: -3, x: -8, y: -6, duration: 0.9, ease: 'power2.out' }, '<0.35')

        // "little": letras que brincan una por una
        .from('.palabra-little .letra', { autoAlpha: 0, y: -10, duration: 0.45, stagger: 0.05, ease: 'back.out(3)' }, '-=0.5')
        // "things": letras que se voltean hacia abajo
        .from(
          '.palabra-things .letra',
          { autoAlpha: 0, rotationX: -90, transformOrigin: '50% 0%', duration: 0.5, stagger: 0.05, ease: 'power2.out' },
          '<0.2',
        )
        // "worth": se revela de izquierda a derecha, como escrita
        .fromTo(
          '.palabra-worth',
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'power1.inOut' },
          '<0.25',
        )
        // "sharing": entra inclinada y se endereza
        .from('.palabra-sharing', { autoAlpha: 0, x: -6, skewX: -25, duration: 0.5, ease: 'power2.out' }, '<0.3')
        // Óvalo dibujado a mano (más rápido a media vuelta, como un trazo real)
        .from('.ovalo-trazo', { drawSVG: '0%', duration: 0.9, ease: 'power2.inOut' }, '-=0.1')

        // Botón
        .from('.boton-enviar', { autoAlpha: 0, y: 12, duration: 0.5, ease: 'power2.out' }, '-=0.4')
    },
    { scope: root },
  )

  async function enviar(evento) {
    evento.preventDefault()
    // Se guardan sin espacios sobrantes al inicio y al final
    const datos = Object.fromEntries(
      [...new FormData(evento.currentTarget)].map(([campo, valor]) => [campo, String(valor).trim()]),
    )
    setEnviando(true)
    try {
      await guardarRespuesta(datos)
      // PENDIENTE: definir qué ve el usuario después de compartir
    } finally {
      setEnviando(false)
    }
  }

  const { titulo, encabezado, campos } = registro

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-x-hidden bg-crema">
      <Header className="fade-suave" />

      <main className="flex flex-1 flex-col items-center px-6 pt-14 pb-10">
        <h1 className="flex w-[78%] max-w-sm justify-between text-[15px] font-bold tracking-[0.3em] text-tinta uppercase">
          <span className="titulo-izq">{titulo.izquierda}</span>
          <span className="titulo-der">{titulo.derecha}</span>
        </h1>

        <form onSubmit={enviar} className="mt-12 flex w-full flex-col items-center">
          {/* Tarjeta rosa con papel amarillo detrás; cae como un sello */}
          <div className="tarjeta relative w-[88%] max-w-sm">
            <div aria-hidden="true" className="papel absolute inset-0 translate-x-1 translate-y-1.5 rotate-[1.2deg] bg-amarillo" />

            <div className="relative bg-rosa px-5 pt-6 pb-7 text-cafe">
              <EncabezadoTarjeta {...encabezado} className="mb-6" />

              <div className="flex flex-col gap-7">
                {campos.map((campo) => (
                  <Campo key={campo.id} {...campo} />
                ))}
              </div>
            </div>
          </div>

          <div className="boton-enviar mt-8">
            <Boton label={registro.boton} ocupado={enviando} className="px-8 text-[11px]" />
          </div>
        </form>
      </main>

      <Footer className="fade-suave" />
    </div>
  )
}

// Todas las preguntas son obligatorias (required). Al salir de un campo se le
// quitan los espacios sobrantes: así un campo con solo espacios cuenta como
// vacío y el navegador no deja compartir hasta que se conteste.
const limpiarEspacios = (evento) => {
  evento.target.value = evento.target.value.trim()
}

function Campo({ id, numero, etiqueta, descripcion, tipo }) {
  const idDescripcion = `${id}-descripcion`
  // text-base (16px) en los campos evita que el iPhone haga zoom al escribir
  const estiloCampo =
    'mt-2.5 w-full rounded-sm bg-white px-3 py-2 text-base text-cafe outline-none focus-visible:ring-2 focus-visible:ring-cafe/40'

  return (
    <div>
      <label htmlFor={id} className="block text-[11px] leading-snug font-semibold">
        {numero && `${numero}. `}
        {etiqueta}
      </label>
      <p id={idDescripcion} className={`mt-0.5 text-[9px] leading-snug ${numero ? 'pl-4' : ''}`}>
        {descripcion}
      </p>
      {tipo === 'area' ? (
        <textarea id={id} name={id} rows={3} required onBlur={limpiarEspacios} aria-describedby={idDescripcion} className={`${estiloCampo} resize-none`} />
      ) : (
        <input id={id} name={id} type="text" required onBlur={limpiarEspacios} autoComplete="name" aria-describedby={idDescripcion} className={estiloCampo} />
      )}
    </div>
  )
}
