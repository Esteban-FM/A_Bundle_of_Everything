import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Carpeta donde vive el sitio publicado. En local y en un hosting propio es
  // la raíz ('/'); en GitHub Pages la pone el workflow (/A_Bundle_of_Everything/).
  base: process.env.BASE_PATH || '/',
})
