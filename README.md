# Proyecto Integrado Final (MongoDB + WebSockets + Handlebars)

## Requisitos
- Node 18+
- MongoDB en local (o setear `MONGO_URI`)

## Instalación
```bash
npm install
cp .env.example .env
# opcional: editar .env
npm start
```

## Endpoints principales
- `GET /api/products?limit=10&page=1&sort=asc|desc&query=<categoria|true|false>`
- `GET /api/products/:pid`
- `POST /api/products` (JSON del producto)
- `PUT /api/products/:pid`
- `DELETE /api/products/:pid`

### Carts
- `POST /api/carts`
- `GET /api/carts/:cid` (populate)
- `POST /api/carts/:cid/product/:pid` (incrementa 1)
- `DELETE /api/carts/:cid/products/:pid`
- `PUT /api/carts/:cid` (reemplaza todos los products: `[ { product, quantity } ]`)
- `PUT /api/carts/:cid/products/:pid` (cambia `quantity`)
- `DELETE /api/carts/:cid` (vacía carrito)

## Vistas
- `/` home simple
- `/realtimeproducts` en tiempo real con Socket.io
- `/products` listado con paginación
- `/products/:pid` detalle
- `/carts/:cid` ver carrito
