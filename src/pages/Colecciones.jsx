import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { animarTituloFavoritos, reducirMovimiento } from '../lib/animaciones'
import { colecciones } from '../data/colecciones'
import { obtenerColecciones } from '../lib/respuestas'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TituloFavoritos from '../components/TituloFavoritos'
import CarruselColecciones from '../components/CarruselColecciones'
import TarjetaAbierta from '../components/TarjetaAbierta'

// Página final "Ver otras colecciones": carrusel con la colección de cada
// persona. Las colecciones se leen EN VIVO del backend (public/api/colecciones.php);
// en desarrollo y en GitHub Pages se usan las de ejemplo (ver src/lib/respuestas.js).
// Mientras cargan se ve una funda vacía que late; si fallan o no hay ninguna,
// un mensaje en su lugar.
export default function Colecciones() {
  const root = useRef(null)
  // Se activa cuando el carrusel terminó de entrar, para animar la funda central
  const [carruselListo, setCarruselListo] = useState(false)
  // Tarjeta abierta: { persona, color, tarjeta, sobre } o null
  const [abierta, setAbierta] = useState(null)
  // null = cargando; [] = no hay ninguna; 'error' = no se pudieron leer
  const [items, setItems] = useState(null)

  useEffect(() => {
    let vigente = true
    obtenerColecciones()
      .then((lista) => vigente && setItems(lista))
      .catch(() => vigente && setItems('error'))
    return () => {
      vigente = false
    }
  }, [])

  useGSAP(
    () => {
      if (reducirMovimiento()) {
        gsap.from('.fade-suave, .titulo-izq, .titulo-der, .carrusel, .descripcion', {
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.1,
          onComplete: () => setCarruselListo(true),
        })
        return
      }

      const tl = gsap.timeline({ delay: 0.15 })
      // Encabezado, pie y título (igual que en Registro)
      tl.from('.fade-suave', { autoAlpha: 0, duration: 0.6, ease: 'power1.out' })
      animarTituloFavoritos(tl)
      tl
        // El carrusel cae suave, como la tarjeta del Registro
        .from('.carrusel', { autoAlpha: 0, y: -50, duration: 1.1, ease: 'power3.out' }, '-=0.3')
        .from('.descripcion', { autoAlpha: 0, y: 12, duration: 0.6, ease: 'power2.out' }, '-=0.5')
        .call(() => setCarruselListo(true), null, '-=0.4')
    },
    { scope: root },
  )

  // Al tocar la tarjeta central: se guarda qué abrir y qué atenuar
  // (el título, el texto y las demás fundas, no la que se abre)
  function abrir(datos) {
    const atenuar = [
      ...root.current.querySelectorAll('.atenuable'),
      ...[...root.current.querySelectorAll('[aria-roledescription=diapositiva]')].filter(
        (d) => !d.contains(datos.tarjeta),
      ),
    ]
    setAbierta({ ...datos, atenuar })
  }

  const { descripcion } = colecciones

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-x-hidden bg-crema">
      <Header className="fade-suave" />

      <main className="flex flex-1 flex-col items-center pt-14 pb-10 lg:pt-[calc(var(--d)*45)] lg:pb-[calc(var(--d)*40)]">
        <TituloFavoritos className="atenuable" />

        <div className="carrusel mt-10 w-full lg:mt-[calc(var(--d)*45)]">
          {Array.isArray(items) && items.length > 0 ? (
            <CarruselColecciones items={items} activo={carruselListo} pausado={abierta !== null} onAbrir={abrir} />
          ) : items === null ? (
            // Cargando: silueta de la funda que late suavemente
            <div
              role="status"
              aria-label={colecciones.cargando}
              className="mx-auto aspect-[743.94/1029.5] w-[min(69vw,28rem)] animate-pulse rounded-sm bg-arena/25 lg:w-[min(34.5vw,calc((100svh-calc(var(--d)*300))*0.7226))]"
            />
          ) : (
            <p role="status" className="mx-auto max-w-xs px-6 text-center font-archivo text-[12.5px] leading-snug font-medium text-cafe lg:max-w-none lg:text-[calc(var(--d)*14)]">
              {items === 'error' ? colecciones.mensajes.error : colecciones.mensajes.vacio}
            </p>
          )}
        </div>

        {/* inline-grid: la primera línea define el ancho y la segunda se reparte en él */}
        {/* En web no va (el diseño no la muestra) */}
        <p className="descripcion atenuable mt-12 inline-grid lg:hidden text-[12.5px] leading-snug text-cafe">
          <span>{descripcion.linea1}</span>
          <span className="flex justify-between gap-4">
            <span>{descripcion.linea2}</span>
            <strong className="font-bold">{descripcion.resaltado}</strong>
          </span>
        </p>
      </main>

      <Footer className="fade-suave" />

      {abierta && (
        <TarjetaAbierta
          {...abierta}
          onCerrado={() => setAbierta(null)}
        />
      )}
    </div>
  )
}
