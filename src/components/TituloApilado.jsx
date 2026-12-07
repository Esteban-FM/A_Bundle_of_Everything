// Título en líneas apiladas. Las líneas "extendidas" reparten sus letras
// a lo ancho de la línea más larga (inline-grid toma ese ancho).
export default function TituloApilado({ lineas, titulo, className = '' }) {
  return (
    <h1 aria-label={titulo} className={`inline-grid gap-y-2 text-[22px] leading-none uppercase ${className}`}>
      {lineas.map(({ texto, estilo }) => {
        if (estilo === 'extendida') {
          return (
            <span key={texto} aria-hidden="true" className="anim-item flex justify-between">
              {[...texto].map((letra, i) => (
                <span key={i}>{letra}</span>
              ))}
            </span>
          )
        }
        return (
          <span
            key={texto}
            aria-hidden="true"
            className={`anim-item ${estilo === 'italica' ? 'tracking-[0.14em] italic' : 'tracking-[0.2em]'}`}
          >
            {texto}
          </span>
        )
      })}
    </h1>
  )
}
