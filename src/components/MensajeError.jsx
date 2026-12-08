import { registro } from '../data/registro'

// Mensaje cuando algo falla al enviar. `codigo` es una llave de
// registro.mensajes (conexion, servidor, campos, limite…); null = no muestra nada.
// Va en azul tinta (la paleta no tiene rojo). role="alert": los lectores de pantalla lo leen en cuanto aparece.
export function MensajeError({ codigo, className = '' }) {
  if (!codigo) return null
  return (
    <p role="alert" className={`font-archivo text-[11px] leading-snug font-medium text-tinta ${className}`}>
      {registro.mensajes[codigo] ?? registro.mensajes.servidor}
    </p>
  )
}
