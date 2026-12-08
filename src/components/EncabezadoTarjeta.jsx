// "little things / worth (sharing)" del encabezado de la tarjeta.
// Cada palabra tiene su propia clase para animarla distinto (ver Registro.jsx):
//   .palabra-little  → letras que brincan una por una
//   .palabra-things  → letras que se voltean hacia abajo
//   .palabra-worth   → se revela de izquierda a derecha, como escrita
//   .palabra-sharing → entra inclinada; luego se dibuja el óvalo (.ovalo-trazo)

const Letras = ({ texto }) =>
  [...texto].map((letra, i) => (
    <span key={i} className="letra inline-block">
      {letra}
    </span>
  ))

// Todo está medido en `em`, así que cambiando el tamaño de letra (prop `tamano`)
// se escala completo: espacios y óvalo incluidos.
// `claseSharing`: fuente/grosor de "sharing" (va en cursiva siempre).
export default function EncabezadoTarjeta({ linea1, linea2, tamano = 'text-[13px]', className = '', claseSharing = 'font-semibold' }) {
  const [little, things] = linea1
  const [worth, sharing] = linea2

  return (
    <p
      aria-label={`${little} ${things} ${worth} ${sharing}`}
      className={`grid w-max gap-y-[0.3em] tracking-[0.1em] ${tamano} ${className}`}
    >
      <span aria-hidden="true" className="flex justify-between gap-[2.5em]">
        <span className="palabra-little">
          <Letras texto={little} />
        </span>
        <span className="palabra-things [perspective:200px]">
          <Letras texto={things} />
        </span>
      </span>

      <span aria-hidden="true" className="flex items-center justify-between gap-[1.2em]">
        <span className="palabra-worth">{worth}</span>
        <span className="relative px-[0.45em]">
          <span className={`palabra-sharing inline-block italic ${claseSharing}`}>{sharing}</span>
          {/* Óvalo trazado "a mano": irregular y se pasa un poco del inicio */}
          <svg
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -inset-x-[0.3em] -inset-y-[0.45em] h-[calc(100%+0.9em)] w-[calc(100%+0.6em)] -rotate-2 overflow-visible"
          >
            <path
              className="ovalo-trazo"
              d="M 16,7 C 38,1 76,2 91,9 C 100,14 99,28 85,33 C 63,40 27,39 11,33 C 0,28 2,13 13,8 C 22,4 34,3 44,5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>
      </span>
    </p>
  )
}
