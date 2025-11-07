# Pizzita Frontend (React + Vite)

Base lista para migrar tu tienda a React. Mantiene estilos negros/plomos y cubre los puntos 2.1–2.8 del plan.

## Requisitos
- Node 18+ (probado con Node 25 / npm 11)
- Backend opcional: Spring Boot en `http://localhost:8080/api` (configurable con `VITE_API_BASE`).

## Setup
```bash
npm install
npm run dev
```

## Variables de entorno
Crear `.env` (opcional):
```
VITE_API_BASE=http://localhost:8080/api
```

## Rutas
- `/` Home
- `/menu` Menú + búsqueda/filtros (mock)
- `/login` Login simulado
- `/signup` y `/contact` (solo visual)
- `/dashboard`, `/gestion/usuarios`, `/gestion/productos` (protegidas con login)

## Conexión a API
Edita `src/services/api.js` y usa `api.get('/productos')`, `api.post('/usuarios')`, etc.
