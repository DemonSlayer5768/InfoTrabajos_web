# InfoTrabajos Web

Frontend de InfoTrabajos construido con React, TypeScript y Vite. Incluye la
landing pública, registro, inicio de sesión, verificación de correo y
dashboards protegidos por rol.

## Stack y comandos

- React 19 y React Router
- TypeScript y Vite 8
- Tailwind CSS 4 y Lucide React

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Conexión con la API

El backend está en el proyecto vecino `../infotrabajos-api`. Su servidor NestJS
usa el prefijo `/api`, escucha por defecto en el puerto `3000` y actualmente
permite solicitudes CORS desde `http://localhost:5173`.

Inicia el backend en una terminal:

```powershell
cd ..\infotrabajos-api
npm install
npm run start:dev
```

El backend requiere su propio `.env` y configuración de servicios. No copies
sus secretos al frontend ni los publiques.

En otra terminal, desde la raíz de este proyecto, inicia Vite en el puerto
permitido por CORS:

```powershell
npm run dev -- --port 5173 --strictPort
```

Configura la URL del API en `.env.local`:

```dotenv
VITE_API_URL=http://localhost:3000/api
VITE_TURNSTILE_SITE_KEY=tu_clave_publica
```

Si `.env.local` ya existe, agrega o actualiza `VITE_API_URL` sin reemplazar las
otras variables que tenga. `.env.local` está ignorado por Git; no lo compartas
ni lo versionees. Para empezar desde cero, usa `.env.example` como referencia.
La clave `VITE_TURNSTILE_SITE_KEY` es pública; la clave secreta de Turnstile
debe permanecer únicamente en el backend. Reinicia Vite tras cambiar variables.

`VITE_API_URL` debe apuntar al origen y prefijo del backend. Si no se define,
el cliente usa `/api`, que apunta al mismo origen del frontend. Este proyecto
no configura un proxy de Vite, así que ese fallback no conecta por sí solo con
el backend local en el puerto `3000`.

## Estructura

```text
src/
├── api/                   # Cliente HTTP, endpoints, contratos y tokens
├── components/            # Componentes globales (auth guard y UI)
├── features/
│   ├── auth/
│   │   ├── components/    # Turnstile e inputs reutilizables
│   │   ├── hooks/         # Lógica de login y registro
│   │   └── pages/         # Páginas y vistas presentacionales
│   ├── dashboard/
│   │   ├── components/
│   │   │   ├── layout/    # Layout, encabezado y sidebar compartidos
│   │   │   ├── headers/   # Encabezados específicos por rol
│   │   │   └── sidebars/  # Sidebars específicos por rol
│   │   ├── data/          # Datos mock
│   │   ├── hooks/         # Controles de dashboard
│   │   └── pages/         # Dashboards de admin, cliente y worker
│   └── home/pages/        # Landing pública
├── hooks/                 # Auth global, verificación de correo y tema
├── routes/                # Definición central de rutas
└── styles/                # CSS global y estilos de Home
```

`packages/shared/` está reservado para contratos o utilidades TypeScript que
sean consumidos tanto por frontend como por backend. No es actualmente un
workspace package; el código exclusivo del frontend pertenece en `src/`.

Vite y TypeScript comparten el alias `@` → `src`.

## Autenticación y rutas

`AuthProvider` mantiene el usuario, el estado de carga y los errores de sesión.
Login y verificación guardan el mismo par de tokens y actualizan el estado
global. El registro envía al usuario a `/verify-email?email=...`; la sesión se
establece después de verificar el correo.

El cliente HTTP intenta renovar el token ante un `401` de una petición
autenticada. Si la renovación falla, limpia los tokens y redirige al login.
Los usuarios `CLIENT` y `WORKER` combinados llegan al dashboard de cliente por
defecto. Las rutas de dashboard comprueban autenticación y rol:

- `/` — inicio
- `/auth/register` — registro
- `/verify-email` — verificación y reenvío
- `/auth/login` — inicio de sesión
- `/dashboard/admin` — placeholder de administración
- `/dashboard/client` — dashboard de cliente
- `/dashboard/worker` — dashboard de worker

## Tema

El tema claro/oscuro se controla desde `ThemeProvider` y se persiste en
`localStorage`. La paleta base está declarada en `src/styles/index.css`:
`#CDE9EC`, `#AAC3D2`, `#8CA0B6`, `#72819B` y `#515F7C`. Para conservar el
contraste entre temas, las vistas deben preferir las utilidades semánticas,
como `bg-bg`, `bg-surface`, `text-text` y `text-primary`.
