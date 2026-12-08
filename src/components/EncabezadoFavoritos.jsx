// "FAVORITOS  2026 / DE {NOMBRE}" de la parte de arriba de las tarjetas.
// Lo comparten la tarjeta del carrusel y la tarjeta abierta, con las mismas
// medidas, para que al abrirla no se note el cambio.
//
// Medidas en `--u` = 1 unidad del SVG de la tarjeta (ancho total 687.47).
// Debe usarse dentro de un elemento con `@container` del ancho de la tarjeta.
export default function EncabezadoFavoritos({ nombre, anio = '2026' }) {
  // Nombres largos: letra un poco más chica para que quepan en una línea
  const tamanoNombre = nombre.length > 12 ? 'text-[calc(var(--u)*25)]' : 'text-[calc(var(--u)*33)]'

  return (
    <div className="absolute top-[calc(var(--u)*45.8)] right-[calc(var(--u)*50.9)] left-[calc(var(--u)*60.9)] font-archivo leading-[1.3] text-tinta-tarjeta uppercase">
      <p className="flex justify-between text-[calc(var(--u)*33)] tracking-[0.2em]">
        <span>Favoritos</span>
        <span>{anio}</span>
      </p>
      <p className={`truncate font-bold tracking-[0.2em] ${tamanoNombre}`}>De {nombre}</p>
    </div>
  )
}
