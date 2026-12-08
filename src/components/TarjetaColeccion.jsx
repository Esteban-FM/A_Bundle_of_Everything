// Tarjeta de color con "FAVORITOS 2026 / DE {NOMBRE}".
// Redibujada con las medidas exactas de tarjeta_rosa/azul/amarilla.svg
// (viewBox 687.47 × 995.49) para poder escribir el nombre de cada persona.
// El texto se mide en cqw (porcentaje del ancho de la tarjeta), así que
// escala con ella.
const COLORES = {
  rosa: 'var(--color-rosa)',
  azul: 'var(--color-azul-claro)',
  amarilla: 'var(--color-amarillo)',
}

export default function TarjetaColeccion({ nombre, color = 'rosa', anio = '2026', className = '' }) {
  // Nombres largos: letra un poco más chica para que quepan en una línea
  const tamanoNombre = nombre.length > 12 ? 'text-[3.6cqw]' : 'text-[4.8cqw]'

  return (
    <div className={`@container relative ${className}`}>
      <svg viewBox="0 0 687.47 995.49" className="block h-full w-full" aria-hidden="true">
        <rect x="10.08" y="11.68" width="665.04" height="974.61" fill={COLORES[color]} />
        <g fill="var(--color-tinta-tarjeta)">
          {/* Doble línea horizontal */}
          <rect x="10.08" y="159.48" width="664.24" height="1" />
          <rect x="10.08" y="164.83" width="664.24" height="1" />
          {/* Dobles líneas verticales */}
          <rect x="50.63" y="159.98" width="1" height="826.31" />
          <rect x="55.44" y="159.98" width="1" height="826.31" />
          <rect x="627.97" y="159.98" width="1" height="826.31" />
          <rect x="632.78" y="159.98" width="1" height="826.31" />
        </g>
      </svg>

      <div className="absolute top-[4.6%] right-[7.4%] left-[8.86%] font-[Archivo,var(--font-sans)] leading-[1.3] text-tinta-tarjeta uppercase">
        <p className="flex justify-between text-[4.8cqw] tracking-[0.2em]">
          <span>Favoritos</span>
          <span>{anio}</span>
        </p>
        <p className={`truncate font-bold tracking-[0.2em] ${tamanoNombre}`}>De {nombre}</p>
      </div>
    </div>
  )
}
