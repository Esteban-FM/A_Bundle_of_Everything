import { useState } from 'react'

// Contenedor de la animación de inicio. Sin `src` muestra solo el bloque
// de color (placeholder). Con video, el bloque hace de esqueleto de carga
// hasta que el video puede reproducirse.
export default function IntroVideo({ src, poster, className = '' }) {
  const [listo, setListo] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-cafe ${!listo && src ? 'animate-pulse' : ''} ${className}`}>
      {src && (
        <video
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${listo ? 'opacity-100' : 'opacity-0'}`}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setListo(true)}
        />
      )}
    </div>
  )
}
