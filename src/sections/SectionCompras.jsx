// ============================================================
// SectionCompras.jsx — SECTION 2
// Ruta PADRE (/compras) con:
//  - Imagen de portada.
//  - Pestañas con <NavLink> hacia sus rutas hijas.
//  - <Outlet/> donde se pinta:
//      /compras          -> Carrito
//      /compras/resumen  -> Resumen
// También lee de Zustand cuántos productos distintos hay,
// para mostrarlo en la pestaña (sin props).
// ============================================================
import { NavLink, Outlet } from 'react-router-dom';

import { useCarritoStore } from '../store/useCarritoStore.js';
import bannerCompras from '../assets/banner-compras.svg';

function SectionCompras() {
  // Cantidad de productos DIFERENTES en el carrito
  const distintos = useCarritoStore((state) => state.productos.length);

  return (
    <section className="seccion">
      <img
        src={bannerCompras}
        alt="Banner de la canasta de compras de Fruti Valle"
        className="seccion__banner"
      />
      <div className="seccion__encabezado">
        <p className="sobrelinea">TU PEDIDO</p>
        <h2>Canasta de compras</h2>
        <p>Revisa tus productos y cantidades antes de confirmar.</p>
      </div>
      <div className="pestanas">
        <NavLink to="/compras" end className="pestanas__item">
          Carrito ({distintos})
        </NavLink>
        <NavLink to="/compras/resumen" className="pestanas__item">
          Resumen de compra
        </NavLink>
      </div>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCompras;
