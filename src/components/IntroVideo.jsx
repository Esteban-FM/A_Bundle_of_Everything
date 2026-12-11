import { useState } from 'react'

// Contenedor de la animación de inicio. Mientras el video carga muestra un
// esqueleto muy tenue (pulso suave); al estar listo, el video aparece con fade
// y el contenedor queda transparente para fundirse con el fondo. Se reproduce
// una sola vez y se queda en el último cuadro (sin loop).
export default function IntroVideo({ src, poster, className = '' }) {
  const [listo, setListo] = useState(false)

  return (
    <div className={`relative overflow-hidden ${listo ? '' : 'animate-pulse bg-cafe/5'} ${className}`}>
      {src && (
        <video
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${listo ? 'opacity-100' : 'opacity-0'}`}
          src={src}
          poster={poster}
          autoPlay
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setListo(true)}
        />
      )}
    </div>
  )
}
