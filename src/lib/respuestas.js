// Guardado de respuestas del formulario.
// PROVISIONAL: aún no hay Supabase. Por ahora solo simula el envío
// para poder probar la página. Se reemplazará por el insert a Supabase.
export async function guardarRespuesta(datos) {
  console.info('[provisional] respuesta que se guardaría:', datos)
  await new Promise((r) => setTimeout(r, 600))
  return { ok: true }
}

// Guarda el WhatsApp de quien quiere que le avisen de nuevas respuestas.
// PROVISIONAL: igual que arriba, se reemplazará por el insert a Supabase.
// `numero` llega solo con dígitos (sin espacios ni guiones).
export async function guardarWhatsApp({ numero, nombre }) {
  console.info('[provisional] WhatsApp que se guardaría:', { numero, nombre })
  await new Promise((r) => setTimeout(r, 600))
  return { ok: true }
}
