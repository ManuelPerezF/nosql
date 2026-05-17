# MovieStream Admin

Panel de administración para **MovieStream**, una plataforma de streaming modelada con MongoDB. Permite gestionar el catálogo de películas y las interacciones de los usuarios.

## Qué hace el proyecto

- **Películas**: listado con filtros por título, género y año. Cada película guarda referencia al género (`genre_id` + `genre_name` desnormalizado) y un arreglo de `actor_ids`.
- **Interacciones**: registro de eventos por usuario y película (`view`, `rating`, `purchase`), con filtros y CRUD.
- **Catálogos auxiliares**: géneros y actores usados como lookup al crear o editar películas.

## Cómo correrlo desde cero

### Requisitos

- [Node.js](https://nodejs.org/) 20 o superior
- Una instancia de **MongoDB** (local o [MongoDB Atlas](https://www.mongodb.com/atlas))
- Si usas Atlas: añade tu IP en **Network Access** y crea un usuario con permisos de lectura/escritura

### 1. Clonar e instalar dependencias

```bash
git clone <url-del-repositorio>
cd nosql

cd backend && npm install
cd ../frontend && npm install
```

### 2. Configurar el backend

Crea `backend/.env`:

```env
PORT=4000
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>/<opciones>
```

La base de datos usada es `**moviestream**` (se define en el código al conectar).

### 3. Cargar datos de ejemplo (seed)

Desde `backend/`:

```bash
npm run seed
```

Este script:

- Borra y recrea la base `moviestream`
- Crea las colecciones `genres`, `actors`, `movies`, `users` e `interactions`
- Define índices
- Inserta géneros, actores, 20 películas, usuarios e interacciones de prueba

> **Aviso:** `npm run seed` hace `dropDatabase()` — no lo ejecutes en producción ni sobre datos que quieras conservar.

### 4. Arrancar la API

En `backend/`:

```bash
npm run dev
```

La API queda en `http://localhost:4000`. Comprueba con:

```bash
curl http://localhost:4000/api/health
```

### 5. Configurar y arrancar el frontend

Crea `frontend/.env.local` (puedes copiar el ejemplo):

```bash
cp .env.local.example .env.local
```

Contenido típico:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

En `frontend/`:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Si la tabla aparece vacía, vuelve a ejecutar `npm run seed` en el backend.

### Resumen de comandos


| Ubicación   | Comando                       | Descripción                                                |
| ----------- | ----------------------------- | ---------------------------------------------------------- |
| `backend/`  | `npm run dev`                 | API en modo desarrollo (puerto 4000)                       |
| `backend/`  | `npm run seed`                | Poblar / resetear la base de datos                         |
| `backend/`  | `npm run build` + `npm start` | API en producción                                          |
| `frontend/` | `npm run dev`                 | Interfaz en [http://localhost:3000](http://localhost:3000) |


## Stack y por qué


| Capa          | Tecnología                             | Motivo                                                                                                                                                                   |
| ------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Base de datos | **MongoDB**                            | Modelo documental flexible; encaja con referencias (`user_id`, `movie_id`) y campos desnormalizados (`genre_name`) o embebidos (`actor_ids[]`) sin joins rígidos de SQL. |
| API           | **Node.js + Express + TypeScript**     | API REST ligera y tipada; rutas claras para películas, interacciones y lookups.                                                                                          |
| Driver DB     | **mongodb** (driver oficial)           | Acceso directo a documentos e índices.                                                                                                                                   |
| Frontend      | **Next.js 16 + React 19 + TypeScript** | App React con routing y build modernos; cliente que consume la API REST.                                                                                                 |
| UI            | **Tailwind CSS 4 + shadcn/ui**         | Componentes accesibles y consistentes (tablas, diálogos, formularios) con poco código custom.                                                                            |


**Arquitectura:** frontend en `localhost:3000` → API Express en `localhost:4000` → MongoDB (`moviestream`). CORS está configurado para ese origen en desarrollo.

## Estructura del repositorio

```
nosql/
├── MODEL.md          # Decisiones de modelado documental
├── backend/          # API Express + seed
└── frontend/         # Panel Next.js
```

## Endpoints principales

- `GET /api/health` — estado de la API
- `GET/POST/PUT/DELETE /api/movies` — películas
- `GET/POST/PUT/DELETE /api/interactions` — interacciones
- `GET /api/lookup/genres` y `GET /api/lookup/actors` — catálogos para formularios

