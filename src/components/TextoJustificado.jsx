// Texto con los cortes de línea exactos del diseño: cada línea reparte sus
// palabras al ancho de la línea más larga; la última línea va centrada.
export default function TextoJustificado({ lineas, className = '' }) {
  const ultima = lineas.length - 1
  return (
    <p aria-label={lineas.join(' ')} className={`inline-grid gap-y-[0.9em] ${className}`}>
      {lineas.map((linea, i) => (
        <span
          key={linea}
          aria-hidden="true"
          className={i === ultima ? 'text-center' : 'flex justify-between'}
        >
          {i === ultima ? linea : linea.split(' ').map((palabra) => <span key={palabra}>{palabra}</span>)}
        </span>
      ))}
    </p>
  )
}
