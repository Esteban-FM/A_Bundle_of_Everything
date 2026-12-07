import { sello } from '../data/sitio'

// Sello circular dibujado en SVG (escala sin perder nitidez).
// Si existe el archivo original del sello, se puede reemplazar por ese.
export default function Sello({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={`text-coral ${className}`} aria-hidden="true">
      <defs>
        {/* Arco superior (izq → der por arriba) y arco inferior (izq → der por abajo) */}
        <path id="sello-arriba" d="M 30,100 A 70,70 0 0 1 170,100" />
        <path id="sello-abajo" d="M 13,100 A 87,87 0 0 0 187,100" />
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="100" cy="100" r="96" />
        <circle cx="100" cy="100" r="62" />
      </g>
      <g fill="currentColor" className="uppercase" style={{ fontSize: 13, letterSpacing: '0.35em' }}>
        <text textAnchor="middle">
          <textPath href="#sello-arriba" startOffset="50%">{sello.arriba}</textPath>
        </text>
        <text textAnchor="middle">
          <textPath href="#sello-abajo" startOffset="50%">{sello.abajo}</textPath>
        </text>
      </g>
      <g fill="currentColor" textAnchor="middle" transform="rotate(8 100 100)">
        <text x="100" y="72" style={{ fontSize: 9 }}>{sello.anioInicio}</text>
        <text x="100" y="98" className="italic uppercase" style={{ fontSize: 15, letterSpacing: '0.04em' }}>
          {sello.centro[0]}
        </text>
        <text x="100" y="116" className="uppercase" style={{ fontSize: 15, letterSpacing: '0.04em' }}>
          {sello.centro[1]}
        </text>
        <text x="100" y="138" style={{ fontSize: 9 }}>{sello.anioFin}</text>
      </g>
    </svg>
  )
}
