# InfoTrabajos Web

Aplicación web de React + TypeScript para la plataforma InfoTrabajos, orientada a conectar clientes con profesionales y gestionar diferentes tipos de dashboard según el rol.

## Stack principal

- React 19
- Vite
- TypeScript
- React Router DOM
- Tailwind CSS
- Lucide React
- Base UI

## Objetivo del proyecto

La app está pensada para manejar:

- landing page pública con información del producto
- registro e inicio de sesión
- verificación de correo y navegación por roles (cliente, worker, administrador)
- dashboards específicos por tipo de usuario
- futuras funcionalidades de servicios, cotizaciones y perfiles

## Estructura del proyecto

```text
infotrabajos-web/
├── public/                     # Archivos públicos estáticos
├── src/
│   ├── App.tsx                 # Componente raíz y montaje del router
│   ├── main.tsx                # Punto de entrada de React
│   ├── assets/                 # Imágenes, iconos y recursos estáticos
│   ├── api/                    # Cliente HTTP, endpoints y tipos de API
│   ├── components/
│   │   ├── layout/             # Layouts reutilizables del sistema
│   │   └── ui/                 # Componentes UI reutilizables (botones, inputs, etc.)
│   ├── hooks/
│   │   ├── useTheme.ts         # Estado y persistencia del tema visual
│   │   └── useVerifyEmail.ts   # Lógica del flujo de verificación de correo
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/     # TurnstileWidget
│   │   │   └── pages/          # LoginPage, RegisterPage y VerifyEmail
│   │   ├── dashboard/
│   │   │   └── pages/          # Dashboards por rol
│   │   └── home/
│   │       └── pages/          # HomePage.tsx
│   ├── lib/
│   │   └── utils.ts            # Helpers generales (ej. cn)
│   ├── routes/
│   │   └── index.tsx           # Definición centralizada de rutas
│   └── styles/
│       ├── index.css           # Paletas y estilos globales
│       └── home.css            # Estilos de la landing page
├── index.html                  # HTML base de Vite
├── package.json                # Scripts, dependencias y configuración del proyecto
├── tsconfig.json               # Configuración principal de TypeScript
├── tsconfig.app.json           # Configuración TS para aplicación
├── tsconfig.node.json          # Configuración TS para Vite/Node
├── vite.config.ts              # Configuración de Vite y aliases
├── .oxlintrc.json              # Reglas de linting
├── README.md                   # Documentación del proyecto
└── package-lock.json           # Lockfile de dependencias
```

## Qué hace cada carpeta

### src/App.tsx

Es el componente principal que monta el router de la aplicación. Aquí se registran las rutas de navegación y se renderiza la vista correspondiente según la URL.

### src/main.tsx

Archivo de entrada de la aplicación. Crea el árbol de React y monta la app dentro del elemento `#root` de `index.html`.

### src/features

Es la capa principal de la arquitectura actual por funcionalidades.

#### src/features/auth

Contiene todo lo relacionado con la autenticación:

- `pages/LoginPage.tsx` y `pages/RegisterPage.tsx` → inicio de sesión y registro
- `components/TurnstileWidget.tsx` → verificación Turnstile requerida para el login
- `pages/VerifyEmailPage.tsx` → conecta el hook de verificación con la vista
- `pages/VerifyEmailView.tsx` → presentación del flujo de verificación

#### src/features/home

Contiene la landing page principal y sus secciones:

- hero section
- buscador de servicios
- categorías
- beneficios
- CTA de registro

#### src/features/dashboard

Contiene los dashboards por tipo de usuario:

- administrador
- cliente
- worker

Cada dashboard sirve como punto de inicio para modularizar contenido futuro por rol.

### src/api

Contiene el cliente HTTP (`client.ts`), las funciones de autenticación (`auth.ts`)
y los tipos de datos intercambiados con el backend (`types.ts`). El cliente API
usa actualmente `http://localhost:3000/api` como URL base.

### src/hooks

Contiene hooks reutilizables de la aplicación:

- `useTheme.ts` → estado y persistencia del tema visual
- `useVerifyEmail.ts` → parámetros de la URL, verificación del correo y reenvío

### src/routes

Centraliza la configuración de rutas para evitar que la navegación quede dispersa en cada vista o archivo.

#### index.tsx

Exporta un arreglo de rutas con:

- `path`
- `element`

Esto permite mantener una base más ordenada cuando la app crece.

### src/components

Aquí van reutilizaciones visuales de la UI global.

- `layout/` → contenedores, shell principal, headers o layouts compartidos
- `ui/` → botones, inputs, cards, etc.

### src/lib

Contiene utilidades reutilizables.

- `utils.ts` incluye helpers como `cn` para combinar clases CSS con Tailwind y resolver conflictos entre estilos.

### src/styles

Archivos CSS globales o por módulo visual.

- `home.css` → estilos de la landing page
- `index.css` → paletas de tema y estilos globales

## Temas claro y oscuro

La aplicación inicia en **tema oscuro** y permite alternar entre ambos temas con
el botón de tema. La selección se guarda en `localStorage` con la clave `theme`
y se conserva al navegar o recargar la aplicación.

Las paletas se definen como variables CSS RGB (`R G B`) en
`src/styles/index.css`: `:root` y `.dark` establecen la paleta oscura, mientras
que `.light` define la paleta clara. También se incluyen colores semánticos de
contraste para texto sobre los fondos primario y de advertencia. Tailwind carga
`tailwind.config.js` desde esa hoja y expone las variables como utilidades
semánticas, por ejemplo:
`bg-bg`, `bg-surface`, `text-text`, `text-text-muted`, `border-border`,
`bg-primary`, `text-success` y `text-danger`.

El hook `src/hooks/useTheme.ts` expone `{ theme, toggle }` y aplica la clase del
tema activo al elemento raíz del documento. El componente reutilizable
`src/components/ui/ThemeToggle.tsx` ofrece el control para cambiarlo. Al crear
pantallas o componentes, usa las utilidades semánticas en lugar de colores
fijos para mantener la apariencia consistente en los dos temas.

### src/assets

Lugar para imágenes, logos o recursos gráficos que se reutilicen por la aplicación.

## Rutas actuales

Actualmente la app define estas rutas principales:

- `/` → Home
- `/auth/login` → Inicio de sesión
- `/auth/register` → Registro
- `/verify-email` → Verificación de correo
- `/dashboard/admin` → Dashboard del administrador
- `/dashboard/client` → Dashboard del cliente
- `/dashboard/worker` → Dashboard del worker

El registro abre `/verify-email?email=...` para mostrar el correo y permitir
reenviar la verificación. El enlace enviado por el backend debe regresar a
`/verify-email?token=...`; al confirmar el token, la aplicación guarda los
tokens de sesión y redirige según el rol del usuario.

## Configuración de Turnstile

El inicio de sesión requiere un token de Cloudflare Turnstile. Configura la clave
pública del sitio en `.env.local` en la raíz del frontend:

```dotenv
VITE_TURNSTILE_SITE_KEY="tu-clave-publica-del-sitio"
```

La clave pública se usa para renderizar `TurnstileWidget` en la pantalla de
login. La clave secreta (`TURNSTILE_SECRET_KEY`) debe permanecer únicamente en
el entorno de la API; nunca la agregues a variables `VITE_*`. Tras cambiar
`.env.local`, reinicia el servidor de Vite.

## Scripts

En el proyecto puedes ejecutar:

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

### Descripción de scripts

- `npm run dev` → inicia el entorno de desarrollo de Vite
- `npm run lint` → revisa el código con Oxlint
- `npm run build` → compila la aplicación para producción
- `npm run preview` → sirve la build localmente para revisión

## Buenas prácticas que se están siguiendo

- separación por features para escalar la app
- centralización de rutas
- uso del alias `@/` para importar desde `src/`
- separación entre lógica de negocio y UI por módulos

## Recomendaciones futuras

Para seguir creciendo sin duplicación, conviene continuar con:

- un `AuthLayout` compartido para login/registro
- componentes reutilizables de formularios
- un `DashboardLayout` común para todos los dashboards
- una estructura por módulos según negocio: `services`, `profile`, `orders`, `users`

## Conclusión

El proyecto ya tiene una buena base de React + Vite y una estructura mejor organizada. La separación por features y rutas centralizadas es un buen punto de partida para que la app crezca sin volverse difícil de mantener.

## paleta de colores

- #CDE9EC, #AAC3D2, #8CA0B6, #72819B, #515F7C
