import sobreUrl from '../assets/Svg/Sobre_acetato.svg'
import selloAzulUrl from '../assets/Svg/Sello_3.svg'
import selloRojoUrl from '../assets/Svg/Sello_2.svg'
import { registro } from '../data/registro'
import TarjetaColeccion from './TarjetaColeccion'
import EncabezadoTarjeta from './EncabezadoTarjeta'

// Tarjeta dentro del sobre de acetato, con "little things worth sharing" y
// los dos sellos encima del acetato.
//
// Medidas (en unidades de los SVG): el sobre mide 743.94 de ancho y la tarjeta
// asoma 226 por arriba, así que el conjunto mide 743.94 × 1029.5.
//
// `conEntrada`: las palabras y los sellos empiezan ocultos para que el carrusel
// los anime (clases .little-things, .sello-azul y .sello-rojo). Sin esta
// opción se muestran desde el principio, sin animación.
// `onAbrir(tarjeta, sobre)`: al tocar la tarjeta (la parte que asoma del sobre).
export default function FundaColeccion({ nombre, color, conEntrada = false, onAbrir }) {
  const oculto = conEntrada ? 'invisible' : ''

  return (
    <div className="relative aspect-[743.94/1029.5] w-full">
      {/* Tarjeta: 687.47 de ancho, centrada (sobresale 29.43 a cada lado del sobre) */}
      <button
        type="button"
        aria-label={`Abrir los favoritos de ${nombre}`}
        onClick={(e) => onAbrir?.(e.currentTarget, e.currentTarget.parentElement.querySelector('.sobre-acetato'))}
        className="tarjeta-coleccion absolute top-0 left-[3.956%] w-[92.41%] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cafe"
      >
        <TarjetaColeccion nombre={nombre} color={color} />
      </button>

      {/* Sobre de acetato y lo que va encima de él */}
      <div className="sobre-acetato @container absolute top-[21.95%] left-0 h-[78.05%] w-full">
        <img src={sobreUrl} alt="" className="absolute inset-0 h-full w-full" draggable="false" />

        <EncabezadoTarjeta
          {...registro.encabezado}
          tamano="text-[5.2cqw]"
          claseSharing="font-archivo font-bold" // "sharing" en Archivo Bold Italic
          className={`little-things absolute top-[76%] left-[10.5%] text-cafe ${oculto}`}
        />

        <img
          src={selloAzulUrl}
          alt=""
          draggable="false"
          className={`sello-azul absolute top-[63%] left-[64.5%] w-[15.5%] ${oculto}`}
        />
        <img
          src={selloRojoUrl}
          alt=""
          draggable="false"
          className={`sello-rojo absolute top-[69%] left-[76.5%] w-[17.5%] ${oculto}`}
        />
      </div>
    </div>
  )
}
