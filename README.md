# Fruti Valle

Aplicación de compras en línea construida con React, React Router y CSS puro. La vitrina consume productos de APIs externas; la canasta permite agregar artículos, ajustar cantidades y eliminarlos, y el resumen muestra el total antes de confirmar el pedido.

## Ejecutar el proyecto

```sh
npm install
npm run dev
```

Para validar la compilación y el código:

```sh
npm run build
npm run lint
```

## Rutas

- `/`: inicio
- `/catalogo`: vitrina cargada con Fetch
- `/catalogo/axios`: vitrina cargada con Axios
- `/compras`: canasta de compras
- `/compras/resumen`: revisión del pedido y confirmación

## APIs externas

- [FakeStoreAPI - productos](https://fakestoreapi.com/products), consumida con Fetch.
- [DummyJSON - productos](https://dummyjson.com/products), consumida con Axios.

Los servicios son públicos y no requieren una clave de API. Los precios que entregan se presentan en USD.

## Créditos

Angie Tatiana Patiño Hurtado · Ficha 3223899 · 2026
