import { Link } from 'react-router'

// Botón en forma de píldora del diseño.
// - href que empieza con "/" → navega dentro del sitio sin recargar
// - sin href → botón normal (type="submit" por defecto, para formularios)
// - ocupado: true → el botón se desactiva un momento (p. ej. mientras se envía)
// - variante: 'claro' (café claro) | 'oscuro' (café oscuro)
// - habilitado: false → se ve atenuado, no se puede tocar ni enfocar
//   y los lectores de pantalla lo anuncian como no disponible.
const VARIANTES = {
  claro: 'bg-cafe-claro',
  oscuro: 'bg-cafe',
}
// Al pasar el mouse (solo en equipos con mouse; en celular no aplica):
// todos los botones se vuelven rosa con letra café
const HOVER = 'hover:bg-rosa hover:text-cafe'

export default function Boton({ label, href, variante = 'oscuro', habilitado = true, ocupado = false, type = 'submit', className = '' }) {
  // Texto en Archivo Medium
  const base = `block rounded-full py-3 text-center font-archivo text-[9px] font-medium tracking-[0.14em] text-crema uppercase select-none ${VARIANTES[variante]} ${className}`
  const activo = `${base} ${HOVER} transition-[transform,background-color,color] duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cafe`

  if (!habilitado) {
    return (
      <span role="link" aria-disabled="true" className={`${base} cursor-not-allowed opacity-40`}>
        {label}
      </span>
    )
  }

  if (!href) {
    return (
      <button type={type} disabled={ocupado} className={`${activo} cursor-pointer disabled:cursor-wait disabled:opacity-60`}>
        {label}
      </button>
    )
  }

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={activo}>
        {label}
      </Link>
    )
  }

  return (
    <a href={href} className={activo}>
      {label}
    </a>
  )
}
