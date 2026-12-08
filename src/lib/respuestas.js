// Guardado de respuestas del formulario.
// PROVISIONAL: aún no hay Supabase. Por ahora solo simula el envío
// para poder probar la página. Se reemplazará por el insert a Supabase.
export async function guardarRespuesta(datos) {
  console.info('[provisional] respuesta que se guardaría:', datos)
  await new Promise((r) => setTimeout(r, 600))
  return { ok: true }
}
