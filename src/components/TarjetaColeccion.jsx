import { COLORES_TARJETA } from '../data/colecciones'
import EncabezadoFavoritos from './EncabezadoFavoritos'

// Tarjeta de color del carrusel: "FAVORITOS 2026 / DE {NOMBRE}".
// Redibujada con las medidas exactas de tarjeta_rosa/azul/amarilla.svg
// (viewBox 687.47 × 995.49) para poder escribir el nombre de cada persona.

export default function TarjetaColeccion({ nombre, color = 'rosa', className = '' }) {
  return (
    <div className={`@container relative ${className}`}>
      <div className="[--u:calc(100cqw/687.47)]">
        <svg viewBox="0 0 687.47 995.49" className="block h-full w-full" aria-hidden="true">
          <rect x="10.08" y="11.68" width="665.04" height="974.61" fill={COLORES_TARJETA[color]} />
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
        <EncabezadoFavoritos nombre={nombre} />
      </div>
    </div>
  )
}
