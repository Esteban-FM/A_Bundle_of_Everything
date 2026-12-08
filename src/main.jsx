import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Archivo, versión variable: un solo archivo con todos los grosores (100–900),
// todos los anchos (62%–125%: ExtraCondensed … Expanded) y cursivas reales.
// Tailwind: font-bold, font-stretch-condensed / font-stretch-expanded, italic…
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/archivo/standard-italic.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
