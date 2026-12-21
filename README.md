# InfoTrabajos Web

Frontend de InfoTrabajos construido con React, TypeScript y Vite. La aplicación
incluye landing pública, registro, inicio de sesión, verificación de correo y
dashboards protegidos por rol.

## Stack y comandos

- React 19, React Router y TypeScript
- Vite 8 y Tailwind CSS 4
- Lucide React

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Configuración

Copia `.env.example` a `.env.local` y configura la URL de la API y la clave
pública de Turnstile:

```dotenv
VITE_API_URL=http://localhost:3000/api
VITE_TURNSTILE_SITE_KEY=
```

Las variables `VITE_*` se incluyen en el código del navegador; no pongas
secretos en ellas. `.env.local` está ignorado por Git y no debe compartirse ni
versionarse. La clave secreta de Turnstile solo pertenece al backend. Reinicia
Vite después de cambiar variables de entorno.

## Estructura

```text
src/
├── api/                   # Cliente HTTP, endpoints, contratos y tokens
├── components/            # Componentes globales (auth guard y UI)
├── features/
│   ├── auth/
│   │   ├── components/    # Turnstile e inputs reutilizables
│   │   ├── hooks/         # Flujos de login y registro
│   │   └── pages/         # Páginas y vistas presentacionales
│   ├── dashboard/
│   │   ├── components/    # Sidebars propios de los dashboards
│   │   ├── data/          # Datos mock de dashboard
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

Vite y TypeScript comparten el alias `@` → `src`. Las rutas de dashboard están
protegidas por rol (`ADMIN`, `CLIENT` y `WORKER`); usuarios sin sesión van al
login y los usuarios con un rol diferente son enviados a un dashboard permitido.
La API base se obtiene de `VITE_API_URL` (usa `/api` si no se define).

## Autenticación

`AuthProvider` mantiene el usuario, carga inicial y errores de sesión. El login
y la verificación guardan el mismo par de tokens y actualizan el estado global;
el registro dirige a `/verify-email?email=...`. Los roles `CLIENT` y `WORKER`
combinados usan el dashboard de cliente por defecto. Un `401` en una petición
autenticada intenta renovar la sesión; si falla, limpia los tokens y redirige
al login.

Rutas principales:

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
`#CDE9EC`, `#AAC3D2`, `#8CA0B6`, `#72819B` y `#515F7C`. Los estilos de vistas
deben preferir las utilidades semánticas de color configuradas para conservar
el contraste entre temas.

/_ ===== DARK THEME ===== _/
--color-bg: #1a1930; /_ fondo general (derivado, un poco más oscuro que #252440) _/
--color-surface: #252440; /_ tarjetas, paneles ← tu color _/
--color-surface-2: #2d2c55; /_ hover, inputs ← tu color _/
--color-border: #3a3970; /_ bordes sutiles _/
--color-border-strong: #4a48a0;

--color-primary: #2823bc; /_ acento principal ← tu color _/
--color-primary-hover: #3b36e0;
--color-primary-active: #2f2c9b; /_ ← tu color _/

--color-text: #edecf7; /_ texto principal _/
--color-text-muted: #a8a6cc; /_ texto secundario _/
--color-text-subtle: #7b79a3;

--color-success: #3dd68c;
--color-warning: #f5b759;
--color-danger: #f2555a;
--color-info: #5b9dff;

/_ ===== LIGHT THEME ===== _/
--color-bg: #F7F6FC; /_ fondo general con tinte lavanda muy suave _/
--color-surface: #FFFFFF; /_ tarjetas _/
--color-surface-2: #EFEDFA; /_ hover, inputs _/
--color-border: #DDD9F0;
--color-border-strong: #B8B3E0;

--color-primary: #2823BC; /_ mismo acento, funciona en claro _/
--color-primary-hover: #302C9B; /_ ← tu color (más oscuro = hover en claro) _/
--color-primary-active:#2F2C79; /_ ← tu color _/

--color-text: #1A1930; /_ texto principal (usa tu tono oscuro) _/
--color-text-muted: #4E4C7A;
--color-text-subtle: #7B79A3;

--color-success: #1B9E5F;
--color-warning: #C98A1B;
--color-danger: #D6363B;
--color-info: #2F6FD6;
