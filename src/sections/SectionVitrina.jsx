// ============================================================
// SectionCatalogo.jsx — SECTION 1
// Es una ruta PADRE (/catalogo). Tiene:
//  - Una imagen de portada (banner) importada desde /assets.
//  - Pestañas con <NavLink> hacia sus rutas HIJAS.
//  - Un <Outlet/> donde se pinta la hija activa:
//      /catalogo        -> ProductosFetch
//      /catalogo/axios  -> ProductosAxios
// ============================================================
import { NavLink, Outlet } from 'react-router-dom';
import bannerCatalogo from '../assets/banner-catalogo.svg';

function SectionCatalogo() {
  return (
    <section className="seccion">
      <img
        src={bannerCatalogo}
        alt="Banner de Fruti Valle con frutas y verduras"
        className="seccion__banner"
      />
      <div className="seccion__encabezado">
        <p className="sobrelinea">FRUTERÍA FRUTI VALLE</p>
        <h2>Frutas y verduras frescas</h2>
        <p>Elige los productos disponibles para tu canasta.</p>
      </div>
      <div className="pestanas">
        <NavLink to="/catalogo" end className="pestanas__item">
          Cargados con fetch
        </NavLink>
        <NavLink to="/catalogo/axios" className="pestanas__item">
          Cargados con Axios
        </NavLink>
      </div>

      {/* Aquí aparece ProductosFetch o ProductosAxios */}
      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;
