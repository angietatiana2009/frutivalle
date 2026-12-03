import { useNavigate } from "react-router-dom";
import { useCarritoStore } from "../store/useCarritoStore.js";

function Inicio() {
  const navigate = useNavigate();
  const cantidad = useCarritoStore((state) =>
    state.productos.reduce((total, producto) => total + producto.cantidad, 0),
  );

  return (
    <section className="inicio">
      <div className="inicio__hero">
        <div className="inicio__contenido">
          <p className="sobrelinea">Fruti Valle · COMPRA FÁCIL</p>
          <h2>Frutas y verduras frescas para elegir lo que te gusta.</h2>
          <p>
            Explora nuestra frutería conectada a servicios externos, arma tu
            canasta y revisa el total antes de confirmar el pedido.
          </p>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate("/catalogo")}
          >
            Explorar productos <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="inicio__ilustracion" aria-hidden="true">
          <span className="inicio__emoji">🛍️</span>
          <span className="inicio__sello">
            Tu frutería
            <br />
            en un solo lugar
          </span>
        </div>
      </div>
      <div className="inicio__beneficios">
        <article className="beneficio">
          <span aria-hidden="true">🌐</span>
          <div>
            <h3>Productos frescos</h3>
            <p>Frutas y verduras disponibles en la frutería.</p>
          </div>
        </article>
        <article className="beneficio">
          <span aria-hidden="true">🧺</span>
          <div>
            <h3>Canasta flexible</h3>
            <p>Agrega, ajusta cantidades o elimina.</p>
          </div>
        </article>
        <article className="beneficio">
          <span aria-hidden="true">🧾</span>
          <div>
            <h3>Total a la vista</h3>
            <p>Revisa el resumen antes de confirmar.</p>
          </div>
        </article>
      </div>
      <div className="inicio__atajos">
        <div>
          <p className="sobrelinea">TU CANASTA</p>
          <h2>
            {cantidad > 0
              ? `${cantidad} ${cantidad === 1 ? "producto" : "productos"} en tu carrito`
              : "¿Qué se te antoja hoy?"}
          </h2>
          <p>
            {cantidad > 0
              ? "Continúa con la revisión de tu pedido."
              : "Explora la vitrina y encuentra algo para ti."}
          </p>
        </div>
        <button
          type="button"
          className="btn btn--secundario"
          onClick={() =>
            navigate(cantidad > 0 ? "/compras/resumen" : "/catalogo")
          }
        >
          {cantidad > 0 ? "Revisar pedido" : "Ver catálogo"}
        </button>
      </div>
    </section>
  );
}

export default Inicio;
