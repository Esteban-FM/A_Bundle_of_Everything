import { useLayoutEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import Inicio from './pages/Inicio'
import Registro from './pages/Registro'
import Colecciones from './pages/Colecciones'
import About from './pages/About'
import Privacidad from './pages/Privacidad'
import { rutas } from './data/rutas'

// Al cambiar de página, empezar siempre desde arriba (si no, el navegador
// conserva el scroll de la página anterior y el Inicio aparecería a media
// transición).
function ScrollArriba() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    // basename: para que las rutas funcionen también dentro de una subcarpeta (GitHub Pages)
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollArriba />
      <Routes>
        <Route path={rutas.inicio} element={<Inicio />} />
        <Route path={rutas.registro} element={<Registro />} />
        <Route path={rutas.colecciones} element={<Colecciones />} />
        <Route path={rutas.about} element={<About />} />
        <Route path={rutas.privacidad} element={<Privacidad />} />
        {/* Cualquier dirección que no exista (o una vieja) regresa al Inicio */}
        <Route path="*" element={<Navigate to={rutas.inicio} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
