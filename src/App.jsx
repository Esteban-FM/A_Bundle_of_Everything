import { BrowserRouter, Route, Routes } from 'react-router'
import Inicio from './pages/Inicio'
import Registro from './pages/Registro'
import { rutas } from './data/rutas'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={rutas.inicio} element={<Inicio />} />
        <Route path={rutas.registro} element={<Registro />} />
      </Routes>
    </BrowserRouter>
  )
}
