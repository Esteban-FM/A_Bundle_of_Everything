import sello from '../assets/Svg/Sello_1.svg'
import { preguntas } from '../data/preguntas'
import { COLORES_TARJETA } from '../data/colecciones'
import EncabezadoFavoritos from './EncabezadoFavoritos'

// Tarjeta abierta con las respuestas, como tarjeta_*_info.svg: renglones de
// cuaderno, preguntas en azul, "A BUNDLE OF EVERYTHING" y el sello pequeño.
//
// Se construye en HTML (no como imagen) para que cada respuesta ocupe los
// renglones que necesite: todo el texto va sobre la misma cuadrícula de
// renglones (cada 27.08 unidades), y si las respuestas son largas la tarjeta
// crece hacia abajo en lugar de encimar textos.
//
// Medidas en `--u` = 1 unidad del SVG (ancho total 687.47), igual que la
// tarjeta del carrusel, para que al abrirla encajen exactamente.
// Para leer cómodo en el celular, preguntas, notas y respuestas van un poco
// más grandes que en el SVG (22 / 14 / 19 en vez de 19.97 / 12.98 / 17).
export default function TarjetaInfo({ nombre, color = 'rosa', respuestas = {}, className = '' }) {
  return (
    <div className={`@container ${className}`}>
      <div className="relative min-h-[calc(var(--u)*995.49)] px-[calc(var(--u)*13.08)_calc(var(--u)*10.3)] py-[calc(var(--u)*11.79)_calc(var(--u)*10.47)] [--u:calc(100cqw/687.47)] [--renglon:calc(var(--u)*27.08)]">
        {/* Fondo de color (equivale al <rect> del SVG) */}
        <div
          className="absolute inset-[calc(var(--u)*11.79)_calc(var(--u)*13.08)_calc(var(--u)*10.47)_calc(var(--u)*10.3)]"
          style={{ background: COLORES_TARJETA[color] }}
        >
          {/* Renglones de cuaderno: desde 191.74 hasta poco antes del pie */}
          <div className="renglones absolute inset-x-0 top-[calc(var(--u)*(191.74-11.79))] bottom-[calc(var(--u)*62)] bg-[repeating-linear-gradient(to_bottom,var(--color-renglon)_0_calc(var(--u)*1),transparent_calc(var(--u)*1)_var(--renglon))]" />
          {/* Doble línea horizontal bajo el encabezado */}
          <div className="absolute inset-x-0 top-[calc(var(--u)*(159.38-11.79))] h-[calc(var(--u)*6.34)] border-y-[length:calc(var(--u)*1)] border-tinta-tarjeta" />
          {/* Dobles líneas verticales */}
          <div className="absolute top-[calc(var(--u)*(159.88-11.79))] bottom-0 left-[calc(var(--u)*(50.79-10.3))] w-[calc(var(--u)*5.8)] border-x-[length:calc(var(--u)*1)] border-tinta-tarjeta" />
          <div className="absolute top-[calc(var(--u)*(159.88-11.79))] bottom-0 left-[calc(var(--u)*(627.31-10.3))] w-[calc(var(--u)*5.8)] border-x-[length:calc(var(--u)*1)] border-tinta-tarjeta" />
        </div>

        <EncabezadoFavoritos nombre={nombre} />

        {/* Preguntas y respuestas, alineadas a los renglones */}
        <dl className="relative pt-[calc(var(--u)*(191.74-11.79))] pr-[calc(var(--u)*60)] pb-[calc(var(--u)*110)] pl-[calc(var(--u)*(68.29-10.3))] font-archivo leading-[var(--renglon)]">
          {preguntas.map(({ id, numero, titulo, nota }) => (
            <div key={id} className="fila-info mb-[var(--renglon)]">
              <dt className="text-[calc(var(--u)*22)] font-medium text-pregunta uppercase">
                {numero}. {titulo}
                {/* leading-0: la letra más chica no altera la altura del renglón.
                    nowrap: si no cabe, la nota pasa completa al siguiente renglón */}
                {nota && (
                  <>
                    {' '}
                    <span className="text-[calc(var(--u)*14)] leading-0 font-normal whitespace-nowrap">{nota}</span>
                  </>
                )}
              </dt>
              <dd className="text-[calc(var(--u)*19)] text-respuesta">{respuestas[id] || '—'}</dd>
            </div>
          ))}
        </dl>

        {/* Pie: "A BUNDLE OF EVERYTHING" y el sello pequeño */}
        <p className="fila-info absolute inset-x-0 bottom-[calc(var(--u)*30)] text-center font-archivo text-[calc(var(--u)*14.7)] font-medium tracking-[0.1em] text-respuesta uppercase">
          A Bundle of Everything
        </p>
        <img
          src={sello}
          alt=""
          className="fila-info absolute bottom-[calc(var(--u)*(995.49-952.7))] left-[calc(var(--u)*562.3)] w-[calc(var(--u)*92.9)]"
        />
      </div>
    </div>
  )
}
