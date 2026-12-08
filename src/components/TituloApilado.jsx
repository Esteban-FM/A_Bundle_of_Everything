// Título en líneas apiladas. Las líneas "extendidas" reparten sus letras
// a lo ancho de la línea más larga (inline-grid toma ese ancho).
// Cada línea lleva la clase `linea-<texto>` (p. ej. .linea-bundle) para poder
// animar una en particular.
// `claseItalica`: clases extra solo para la línea en cursiva (p. ej. otro grosor).
export default function TituloApilado({ lineas, titulo, className = '', claseItalica = '' }) {
  return (
    <h1 aria-label={titulo} className={`inline-grid gap-y-2 text-[22px] leading-none uppercase ${className}`}>
      {lineas.map(({ texto, estilo }) => {
        if (estilo === 'extendida') {
          return (
            <span key={texto} aria-hidden="true" className={`anim-item linea-${texto.toLowerCase()} flex justify-between`}>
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
            className={`anim-item linea-${texto.toLowerCase()} ${estilo === 'italica' ? `tracking-[0.14em] italic ${claseItalica}` : 'tracking-[0.2em]'}`}
          >
            {texto}
          </span>
        )
      })}
    </h1>
  )
}
