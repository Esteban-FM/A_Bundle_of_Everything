import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { gsap, useGSAP } from '../lib/gsap'
import { animarLittleThings, animarTituloFavoritos, crearEstampado, reducirMovimiento } from '../lib/animaciones'
import { guardarRespuesta } from '../lib/respuestas'
import { MensajeError } from '../components/MensajeError'
import { registro } from '../data/registro'
import { tituloFavoritos } from '../data/sitio'
import selloWebUrl from '../assets/Svg/Sello_4.svg'
import { rutas } from '../data/rutas'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Boton from '../components/Boton'
import EncabezadoTarjeta from '../components/EncabezadoTarjeta'
import PopupAviso from '../components/PopupAviso'
import TituloFavoritos from '../components/TituloFavoritos'

// Página "Crear mi colección": formulario en una tarjeta.
// Animación de entrada: "Favoritos del" entra desde la izquierda, "2026" desde
// la derecha, la tarjeta cae suave y luego cada palabra del encabezado aparece
// con su propio efecto; al final se dibuja el óvalo de "sharing".
//
// Web (lg): dos columnas. A la izquierda (fija al bajar) el título en dos
// líneas, la descripción y "little things worth sharing"; a la derecha la
// tarjeta azul con el sello rojo (Sello_4), que se estampa al final.
// En celular la tarjeta sigue rosa con el papel amarillo.
const ES_WEB = '(min-width: 64rem)'

export default function Registro() {
  const root = useRef(null)
  const navigate = useNavigate()
  const [enviando, setEnviando] = useState(false)
  // Quien acaba de compartir: { nombre, coleccionId }; si existe, se muestra la tarjeta de aviso
  const [compartido, setCompartido] = useState(null)
  // Código del error al compartir (ver registro.mensajes) o null
  const [error, setError] = useState(null)

  // Atajo de prueba SOLO en desarrollo (pnpm dev): abrir la página con
  // ?probar-popup muestra la tarjeta de aviso sin llenar ni guardar nada.
  // En el sitio publicado (pnpm build) este bloque no existe.
  useEffect(() => {
    if (!import.meta.env.DEV || !new URLSearchParams(window.location.search).has('probar-popup')) return
    const espera = setTimeout(() => setCompartido({ nombre: '(prueba)', coleccionId: null }), 3500)
    return () => clearTimeout(espera)
  }, [])

  useGSAP(
    () => {
      if (reducirMovimiento()) {
        gsap.from('.fade-suave, .titulo-izq, .titulo-der, .tarjeta, .boton-enviar, .lado-web, .sello-web', {
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.1,
        })
        return
      }

      const web = window.matchMedia(ES_WEB).matches
      const tl = gsap.timeline({ delay: 0.15 })
      // Encabezado, pie y título
      tl.from('.fade-suave', { autoAlpha: 0, duration: 0.6, ease: 'power1.out' })
      animarTituloFavoritos(tl)

      tl
        // Tarjeta: cae suave con un ligero giro y se asienta
        .from('.tarjeta', { autoAlpha: 0, y: -50, rotation: -5, scale: 1.06, duration: 1.1, ease: 'power3.out' }, '-=0.3')
        // El papel amarillo se acomoda un instante después, como empujado
        .from('.papel', { rotation: -3, x: -8, y: -6, duration: 0.9, ease: 'power2.out' }, '<0.35')

        // "little things worth sharing", cada palabra con su efecto (ver animaciones.js).
        // En web está en la columna izquierda, no dentro de la tarjeta.
        .add(animarLittleThings(root.current.querySelector(web ? '.lado-web' : '.tarjeta')), '-=0.5')

        // Botón
        .from('.boton-enviar', { autoAlpha: 0, y: 12, duration: 0.5, ease: 'power2.out' }, '-=0.4')

      if (web) {
        tl.from('.descripcion-web', { autoAlpha: 0, y: 12, duration: 0.6, ease: 'power2.out' }, 0.6)
        // Sello rojo: se estampa sobre la esquina de la tarjeta al final
        tl.add(crearEstampado(root.current.querySelector('.sello-web'), { escala: 2, giro: 20 }).play(), '-=0.2')
      }
    },
    { scope: root },
  )

  async function enviar(evento) {
    evento.preventDefault()
    // Se guardan sin espacios sobrantes al inicio y al final
    const datos = Object.fromEntries(
      [...new FormData(evento.currentTarget)].map(([campo, valor]) => [campo, String(valor).trim()]),
    )
    const formulario = evento.currentTarget
    setEnviando(true)
    setError(null)
    try {
      const coleccionId = await guardarRespuesta(datos)
      // Se vacía el formulario para que no se comparta dos veces
      formulario.reset()
      setCompartido({ nombre: datos.nombre, coleccionId })
    } catch (e) {
      // Las respuestas NO se borran: la persona puede intentar de nuevo
      setError(e.codigo ?? 'servidor')
    } finally {
      setEnviando(false)
    }
  }

  const { encabezado, campos } = registro

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-x-clip bg-crema">
      <Header className="fade-suave" />

      <main className="flex flex-1 flex-col items-center px-6 pt-14 pb-10 lg:grid lg:grid-cols-[calc(var(--d)*422)_1fr] lg:items-start lg:px-0 lg:pt-[calc(var(--d)*65)] lg:pb-[calc(var(--d)*60)]">
        <TituloFavoritos className="lg:hidden" />

        {/* Web: columna izquierda, se queda fija mientras se baja por el formulario.
            (La página usa overflow-x-clip y no -hidden: -hidden rompe el sticky) */}
        <aside className="hidden lg:sticky lg:top-[calc(var(--d)*30)] lg:flex lg:h-[calc(var(--d)*483)] lg:flex-col lg:justify-center lg:border-r lg:border-cafe lg:pl-[calc(var(--d)*100)]">
          <TituloWeb />
          {/* grid w-max: la línea más larga marca el ancho; "vale la" se alinea a su orilla derecha */}
          <p className="descripcion-web mt-[calc(var(--d)*34)] grid w-max font-archivo text-[calc(var(--d)*16)] leading-[1.32] font-light text-cafe">
            {registro.descripcionWeb.map(({ texto, resaltado, fila }, i) =>
              fila ? (
                <span key={i} className="flex justify-between">
                  {fila.map((parte, j) => (
                    <TextoDescripcion key={j} {...parte} />
                  ))}
                </span>
              ) : (
                <TextoDescripcion key={i} texto={texto} resaltado={resaltado} />
              ),
            )}
          </p>
          <EncabezadoTarjeta
            {...encabezado}
            tamano="text-[calc(var(--d)*19)]"
            className="lado-web mt-[calc(var(--d)*80)] ml-[calc(var(--d)*32)] text-arena"
          />
        </aside>

        <form onSubmit={enviar} className="mt-12 flex w-full flex-col items-center lg:mt-[calc(var(--d)*12)] lg:w-max lg:items-end lg:pl-[calc(var(--d)*114)]">
          {/* Papel amarillo detrás en celular y web. Celular: tarjeta rosa.
              Web: tarjeta azul con el sello rojo en la esquina. Cae como un sello */}
          <div className="tarjeta relative w-[88%] max-w-sm lg:w-[calc(var(--d)*480)] lg:max-w-none">
            <div aria-hidden="true" className="papel absolute inset-0 translate-x-1 translate-y-1.5 rotate-[1.2deg] bg-amarillo" />

            <div className="relative bg-rosa px-5 pt-6 pb-7 text-cafe lg:bg-azul-claro lg:px-[calc(var(--d)*40)] lg:pt-[calc(var(--d)*44)] lg:pb-[calc(var(--d)*50)]">
              <EncabezadoTarjeta {...encabezado} className="mx-auto mb-6 lg:hidden" />

              <div className="flex flex-col gap-7 lg:gap-[calc(var(--d)*30)]">
                {campos.map((campo) => (
                  <Campo key={campo.id} {...campo} />
                ))}
              </div>

              {/* Campo trampa contra robots: invisible para las personas (y para
                  lectores de pantalla); si llega lleno, el servidor no guarda nada */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="sitio_web">No llenar este campo</label>
                <input id="sitio_web" name="sitio_web" type="text" tabIndex={-1} autoComplete="off" />
              </div>
            </div>

            <img
              src={selloWebUrl}
              alt=""
              draggable="false"
              className="sello-web pointer-events-none absolute top-[calc(var(--d)*6)] -right-[calc(var(--d)*30)] hidden w-[calc(var(--d)*78)] select-none lg:block"
            />
          </div>

          <MensajeError
            codigo={error}
            className="mt-6 w-[88%] max-w-sm text-center lg:mt-[calc(var(--d)*20)] lg:w-[calc(var(--d)*480)] lg:text-[calc(var(--d)*12)]"
          />

          <div className="boton-enviar mt-8 lg:mt-[calc(var(--d)*24)] lg:mr-[calc(var(--d)*10)]">
            <Boton
              label={registro.boton}
              ocupado={enviando}
              className="px-7 text-[11px] lg:w-[calc(var(--d)*165)] lg:py-[calc(var(--d)*16)] lg:text-[calc(var(--d)*15)]"
            />
          </div>
        </form>
      </main>

      <Footer className="fade-suave" />

      <PopupAviso
        abierto={compartido !== null}
        nombre={compartido?.nombre}
        coleccionId={compartido?.coleccionId}
        onCerrar={() => setCompartido(null)}
        // Después de dejar su número, la persona regresa al Inicio
        onEnviado={() => navigate(rutas.inicio)}
      />
    </div>
  )
}

// Fragmento de la descripción de web: lo resaltado en Archivo Medium
function TextoDescripcion({ texto, resaltado }) {
  return resaltado ? <strong className="font-medium">{texto}</strong> : <span>{texto}</span>
}

// Título de web en dos líneas: "FAVORITOS" / "DEL   2026" (en negritas).
// Usa las mismas clases que TituloFavoritos para animarse igual.
function TituloWeb() {
  const [favoritos, ...resto] = tituloFavoritos.izquierda.split(' ')
  return (
    <h1
      aria-label={`${tituloFavoritos.izquierda} ${tituloFavoritos.derecha}`}
      className="inline-grid w-max gap-y-[calc(var(--d)*8)] text-[calc(var(--d)*22)] leading-none tracking-[0.2em] text-tinta uppercase"
    >
      <span aria-hidden="true" className="titulo-izq">{favoritos}</span>
      <span aria-hidden="true" className="titulo-der flex justify-between font-bold">
        <span>{resto.join(' ')}</span>
        <span>{tituloFavoritos.derecha}</span>
      </span>
    </h1>
  )
}

// Límites de largo: 40 letras el nombre y 600 cada respuesta (los mismos que
// revisa el servidor en public/api/comun.php).
// Todas las preguntas son obligatorias (required). Al salir de un campo se le
// quitan los espacios sobrantes: así un campo con solo espacios cuenta como
// vacío y el navegador no deja compartir hasta que se conteste.
const limpiarEspacios = (evento) => {
  evento.target.value = evento.target.value.trim()
}

// Título de la pregunta en Archivo Medium; subtexto en Archivo Light
function Campo({ id, numero, etiqueta, descripcion, tipo }) {
  const idDescripcion = descripcion ? `${id}-descripcion` : undefined
  // text-base (16px) en los campos evita que el iPhone haga zoom al escribir
  const estiloCampo =
    'mt-2.5 w-full rounded-sm bg-white px-3 py-2 text-base text-cafe outline-none focus-visible:ring-2 focus-visible:ring-cafe/40'

  return (
    <div>
      <label htmlFor={id} className="block font-archivo text-[11px] leading-snug font-medium lg:text-[calc(var(--d)*12.5)]">
        {numero && `${numero}. `}
        {etiqueta}
      </label>
      {descripcion && (
        <p id={idDescripcion} className={`mt-0.5 font-archivo text-[9px] leading-snug font-light lg:text-[calc(var(--d)*9.5)] ${numero ? 'pl-4 lg:pl-[calc(var(--d)*20)]' : ''}`}>
          {descripcion}
        </p>
      )}
      {tipo === 'area' ? (
        <textarea id={id} name={id} rows={1} required maxLength={600} onBlur={limpiarEspacios} aria-describedby={idDescripcion} className={`${estiloCampo} h-11 resize-none py-2.5 leading-6 lg:h-[calc(var(--d)*70)]`} />
      ) : (
        <input id={id} name={id} type="text" required maxLength={40} onBlur={limpiarEspacios} autoComplete="name" aria-describedby={idDescripcion} className={`${estiloCampo} h-7 py-0 lg:h-[calc(var(--d)*30)]`} />
      )}
    </div>
  )
}
