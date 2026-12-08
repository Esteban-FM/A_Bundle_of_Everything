import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { animarTituloFavoritos, reducirMovimiento } from '../lib/animaciones'
import { colecciones } from '../data/colecciones'
import { coleccionesEjemplo } from '../data/colecciones-ejemplo'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TituloFavoritos from '../components/TituloFavoritos'
import CarruselColecciones from '../components/CarruselColecciones'

// Página final "Ver otras colecciones": carrusel con la colección de cada
// persona. Por ahora con DATOS DE EJEMPLO; después vendrán de
// src/data/respuestas.json (exportado de Supabase).
export default function Colecciones() {
  const root = useRef(null)
  // Se activa cuando el carrusel terminó de entrar, para animar la funda central
  const [carruselListo, setCarruselListo] = useState(false)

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

  const { descripcion } = colecciones

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-x-hidden bg-crema">
      <Header className="fade-suave" />

      <main className="flex flex-1 flex-col items-center pt-14 pb-10">
        <TituloFavoritos />

        <div className="carrusel mt-10 w-full">
          <CarruselColecciones items={coleccionesEjemplo} activo={carruselListo} />
        </div>

        {/* inline-grid: la primera línea define el ancho y la segunda se reparte en él */}
        <p className="descripcion mt-12 inline-grid text-[12.5px] leading-snug text-cafe">
          <span>{descripcion.linea1}</span>
          <span className="flex justify-between gap-4">
            <span>{descripcion.linea2}</span>
            <strong className="font-bold">{descripcion.resaltado}</strong>
          </span>
        </p>
      </main>

      <Footer className="fade-suave" />
    </div>
  )
}
