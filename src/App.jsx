import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './layouts/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import ProductosAxios from './pages/ProductosAxios.jsx'
import ProductosFetch from './pages/ProductosFetch.jsx'
import Carrito from './pages/Carrito.jsx'
import Resumen from './pages/Resumen.jsx'
import SectionCompras from './sections/SectionCompras.jsx'
import SectionVitrina from './sections/SectionVitrina.jsx'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="catalogo" element={<SectionVitrina />}>
            <Route index element={<ProductosFetch />} />
            <Route path="axios" element={<ProductosAxios />} />
          </Route>
          <Route path="compras" element={<SectionCompras />}>
            <Route index element={<Carrito />} />
            <Route path="resumen" element={<Resumen />} />
          </Route>
          <Route path="404" element={<NoEncontrado />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
