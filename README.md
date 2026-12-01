<a id="inicio"></a>

<div align="center">
  <img src="docs/banner-frontend.svg" alt="HeartReach — Dona un día. Cambia una vida." width="100%" />
</div>

<br />

<div align="center">
  <img src="https://img.shields.io/badge/React-18.2-1F4D3F?style=for-the-badge&logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-5.2-2E6B57?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5" />
  <img src="https://img.shields.io/badge/React_Router-6.23-E85D42?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 6" />
  <img src="https://img.shields.io/badge/GSAP-3.15-C9472C?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Leaflet-1.9-3F7D69?style=for-the-badge&logo=leaflet&logoColor=white" alt="Leaflet" />
  <img src="https://img.shields.io/badge/Socket.IO-4.7-1F4D3F?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO" />
  <img src="https://img.shields.io/badge/Build-passing-2E8B57?style=for-the-badge&logo=checkmarx&logoColor=white" alt="Build passing" />
  <br /><br />
  <a href="https://github.com/SethRoll3/HeartReach-frontend"><img src="https://img.shields.io/badge/Repositorio-GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="Repositorio en GitHub" /></a>
</div>

<h3 align="center">Una interfaz cálida y editorial para encontrar voluntariados de un día cerca de ti.</h3>

<p align="center">
  <sub>Proyecto final · <strong>Los Gauchitos</strong> · Guatemala 🇬🇹</sub>
</p>

---

## Tabla de contenidos

| | |
| :-- | :-- |
| [✨ Qué es HeartReach](#que-es) | [🖼️ Vista del producto](#vista) |
| [🧭 Experiencia por rol](#experiencia) | [🎨 Sistema de diseño](#diseno) |
| [🧱 Stack](#stack) | [🏗️ Arquitectura](#arquitectura) |
| [🗺️ Rutas](#rutas) | [🪝 Capa de datos](#datos) |
| [📍 Mapas](#mapas) | [💬 Chat en tiempo real](#chat) |
| [⚡ Rendimiento](#rendimiento) | [🚀 Puesta en marcha](#instalacion) |
| [🧪 Calidad y estado](#calidad) | [🧭 Deuda técnica y roadmap](#roadmap) |
| [👥 Equipo](#equipo) | [📄 Licencia](#licencia) |

---

<a id="que-es"></a>

## ✨ Qué es HeartReach

> **Ayudar no debería ser complicado.** HeartReach conecta a personas con voluntariados de un día, cerca de su casa, con organizaciones reales de Guatemala.

La pregunta que originó el proyecto fue simple: *“¿por qué la gente no hace voluntariado?”*. La respuesta se repetía: falta de tiempo, causas que no resuenan y la sensación de que “está muy lejos”. La interfaz está diseñada para derribar exactamente esas tres barreras:

| La barrera | La respuesta en producto |
| :-- | :-- |
| *“No tengo tiempo”* | Voluntariados de **un solo día**, con fecha, horario y cupo visibles. |
| *“No sé dónde ayudar”* | Un **mapa vivo** con geolocalización y un radio de 50 km. |
| *“No conozco a nadie”* | Perfiles de organizaciones, reseñas y **chat directo** sin intermediarios. |

El resultado es una experiencia que se siente más cercana a una revista que a un formulario: fotografía grande, tipografía editorial, movimiento sutil y formularios que respiran.

### Ficha rápida

| | |
| :-- | :-- |
| **17 rutas** | 6 públicas, 6 con sesión, 2 de asociación, 2 de administración y 1 página 404. |
| **8 hooks de dominio** | Autenticación, voluntariados, organizaciones, solicitudes, admin, búsqueda y chat. |
| **79 archivos** en `src/` | Aproximadamente **8.900 líneas** entre JSX, JS y CSS. |
| **Build de producción** | **593 módulos** transformados en ~3,2 s. |
| **Diseño** | Sistema propio en CSS con tokens **OKLCH**, sin framework de UI. |

---

<a id="vista"></a>

## 🖼️ Vista del producto

<div align="center">
  <img src="docs/preview-home.svg" alt="Vista conceptual de la página de inicio de HeartReach" width="100%" />
  <sub>Vista conceptual de la home: hero editorial, collage de fotografías, tarjetas de voluntariados y mapa integrado.</sub>
</div>

### Las pantallas que sostienen la experiencia

| Pantalla | Ruta | Lo que la hace especial |
| :-- | :-- | :-- |
| **Login / Registro** | `/login` | Panel visual con fotografía a sangre, quote y transición entre login y registro. |
| **Home** | `/home` | Hero con parallax, “cómo funciona” con scroll pinneado, impacto con count-up, bento de causas y marquee. |
| **Voluntariados** | `/VoluntersView` | Grid de tarjetas con imagen, horario y CTA; skeletons mientras carga. |
| **Detalle del voluntariado** | `/infoVoluntering/:id` | Ficha con cupos, horario, dirección geocodificada y mapa del punto de encuentro. |
| **Organizaciones** | `/organizations` | Directorio con imagen, dirección y teléfono. |
| **Detalle de organización** | `/infoOrganization/:id` | Hero, pestañas de información, voluntariados y reseñas con estrellas. |
| **Perfil y edición** | `/userProfile` · `/userEditProfile` | Vista de solo lectura y modo edición con avatar, habilidades y validación visual. |
| **Chat** | `/Chat` | Lista de contactos, búsqueda global, burbujas y envío en tiempo real. |
| **Solicitudes** | `/Solicitudes` | Bandeja de organizaciones pendientes con aprobar/denegar y confirmación. |
| **Panel admin** | `/AdminPanel` | Tabs de usuarios, admins y asociaciones con búsqueda y estadísticas. |
| **Quiénes somos** | `/AboutUs` | Storytelling, bento de diferenciadores y CTA final. |
| **404** | `*` | Una página 404 con personalidad, no un callejón sin salida. |

---

<a id="experiencia"></a>

## 🧭 Experiencia por rol

| Capacidad | Visitante | `USER` | `ADMIN-ASOCIATION` | `ADMIN` |
| :-- | :--: | :--: | :--: | :--: |
| Explorar home, organizaciones y “quiénes somos” | ✅ | ✅ | ✅ | ✅ |
| Ver voluntariados y su detalle | — | ✅ | ✅ | ✅ |
| Registrarse, iniciar sesión y editar perfil | ✅ | ✅ | ✅ | ✅ |
| Asignarse / darse de baja de un voluntariado | — | ✅ | ✅ | ✅ |
| Reseñar una organización | — | ✅ | ✅ | ✅ |
| Chatear con personas y organizaciones | — | ✅ | ✅ | ✅ |
| Solicitar el registro de una organización | — | ✅ | — | — |
| Publicar voluntariados | — | — | ✅ | — |
| Aprobar o denegar organizaciones | — | — | — | ✅ |
| Gestionar usuarios y administradores | — | — | — | ✅ |

> La protección vive en dos capas: `ProtectedRoute` valida el JWT en el cliente y la API vuelve a validarlo en cada petición. El rol se lee del payload del token (`jwt-decode`).

---

<a id="diseno"></a>

## 🎨 Sistema de diseño

Un solo tema, perfeccionado. La identidad combina **verde pino** (confianza, naturaleza) con **coral terracota** (calidez, el “heart” de la marca) sobre papel cálido. Todos los colores están definidos en **OKLCH** para mantener luminosidad y contraste coherentes.

<div align="center">
  <img src="https://img.shields.io/badge/-1F4D3F-1F4D3F?style=flat-square" alt="#1F4D3F" />
  <img src="https://img.shields.io/badge/-2E6B57-2E6B57?style=flat-square" alt="#2E6B57" />
  <img src="https://img.shields.io/badge/-E85D42-E85D42?style=flat-square" alt="#E85D42" />
  <img src="https://img.shields.io/badge/-C9472C-C9472C?style=flat-square" alt="#C9472C" />
  <img src="https://img.shields.io/badge/-FBF8F2-FBF8F2?style=flat-square" alt="#FBF8F2" />
  <img src="https://img.shields.io/badge/-22251F-22251F?style=flat-square" alt="#22251F" />
  <img src="https://img.shields.io/badge/-E6E0D5-E6E0D5?style=flat-square" alt="#E6E0D5" />
</div>

| Token | OKLCH | Hex de referencia | Uso |
| :-- | :-- | :-- | :-- |
| `--pine-700` | `oklch(0.38 0.07 162)` | `#1F4D3F` | Marca, botones primarios, navbar. |
| `--pine-900` | `oklch(0.26 0.05 162)` | `#123C31` | Fondos oscuros y banda de impacto. |
| `--coral-600` | `oklch(0.62 0.18 34)` | `#E85D42` | Acento, CTA, corazón, selección de texto. |
| `--paper` | `oklch(0.985 0.004 95)` | `#FBF8F2` | Fondo principal cálido. |
| `--ink` | `oklch(0.22 0.012 75)` | `#22251F` | Texto principal. |
| `--line` | `oklch(0.90 0.008 90)` | `#E6E0D5` | Bordes y separadores. |
| `--success` | `oklch(0.58 0.13 150)` | `#2E8B57` | Confirmaciones. |
| `--danger` | `oklch(0.57 0.20 27)` | `#C9472C` | Errores y acciones destructivas. |

### Tipografía

| Rol | Fuente | Detalle |
| :-- | :-- | :-- |
| **Display** | **Bricolage Grotesque** | Títulos con `letter-spacing: -0.02em`, personalidad editorial. |
| **Cuerpo** | **Inter** | Lectura cómoda, `line-height: 1.6`, features `cv05` y `ss01`. |
| **Mono** | **JetBrains Mono** | Eyebrows, metadatos y etiquetas técnicas. |

La escala es fluida con `clamp()`: desde `--step--1` (0.83 → 0.92 rem) hasta `--step-5` (2.9 → 5.25 rem). No hay tamaños “mágicos” sueltos: todo sale de tokens.

### Espacio, forma y profundidad

- **Grid**: contenedor de `1240px` (y `1400px` para el hero) con padding lateral fluido.
- **Espaciado**: escala de `0.25rem` a `8rem` (`--space-1` … `--space-10`).
- **Radios**: `8px` inputs, `12px` controles, `16px` tarjetas, `999px` pills.
- **Sombras**: tintadas en verde pino, nunca negro puro, en cuatro elevaciones.
- **Easing**: curvas fuertes (`cubic-bezier(0.23, 1, 0.32, 1)` y familia) y duraciones cortas para que la interfaz se sienta viva, no lenta.

### Movimiento

| Primitiva | Tecnología | Dónde se siente |
| :-- | :-- | :-- |
| `SmoothScroll` | **Lenis** + ticker de GSAP | Scroll global suave, sincronizado con ScrollTrigger. |
| `ScrollProgress` | Lenis + `scaleX` | Barra coral de progreso en la parte superior. |
| `Reveal` | IntersectionObserver + CSS | Secciones que aparecen al entrar en viewport. |
| `PageTransition` | **Framer Motion** | Fade + subida de 8 px al cambiar de ruta. |
| `MagneticButton` | Framer Motion springs | El CTA del hero se acerca sutilmente al puntero. |
| Parallax del hero | **GSAP ScrollTrigger** | Fotografías que se mueven a distinta velocidad. |
| “Cómo funciona” | GSAP timeline + `pin` | Tres paneles que se cruzan mientras haces scroll. |
| Count-up de impacto | GSAP + ScrollTrigger | Las cifras suben una sola vez al entrar. |
| Marquee de cierre | **Swiper** Autoplay + FreeMode | Carrusel infinito de fotografías. |
| `BackToTop` | Lenis | Aparece tras 700 px y vuelve arriba con suavidad. |
| `Tooltip` | Implementación propia | Delay de 350 ms y modo instantáneo al encadenar. |
| `ConfirmDialog` | Focus + teclado | `ESC` cancela, `Enter` confirma, foco en la acción. |
| `Skeleton` | CSS shimmer | Carga percibida en tarjetas, filas y contactos. |

> **Accesibilidad del movimiento:** `prefers-reduced-motion` desactiva animaciones y suavizado; `Reveal` es visible por defecto y solo se oculta cuando el observer está disponible. El foco visible usa un outline coral de 2,5 px.

---

<a id="stack"></a>

## 🧱 Stack

| Capa | Tecnología | Para qué |
| :-- | :-- | :-- |
| UI | **React 18.2** | Componentes y Suspense. |
| Build | **Vite 5.2** | Dev server instantáneo y build optimizado. |
| Routing | **React Router 6.23** | Rutas anidadas, lazy loading y guards. |
| HTTP | **Axios** | Cliente con interceptor de token. |
| Animación | **GSAP 3.15 + ScrollTrigger** | Coreografías ligadas al scroll. |
| Animación | **Framer Motion 11** | Transiciones de ruta y microinteracciones. |
| Scroll | **Lenis 1.3** | Suavizado sincronizado con GSAP. |
| Carruseles | **Swiper 12** | Cards de voluntariados y marquee. |
| Mapas | **Leaflet 1.9 + React-Leaflet 4.2** | Mapa, marcadores, círculos y flyTo. |
| Tiempo real | **Socket.IO Client 4.7** | Mensajería instantánea. |
| Feedback | **react-hot-toast** | Toasts de éxito y error con la paleta de marca. |
| Iconos | **react-icons 5.6** | Set Font Awesome. |
| Auth | **jwt-decode 4** | Lectura del payload y expiración en el cliente. |
| Geodistancia | **haversine-distance** | Filtro de 50 km alrededor del usuario. |
| Estilos | **CSS propio + OKLCH** | Sistema de diseño sin dependencias de UI. |

---

<a id="arquitectura"></a>

## 🏗️ Arquitectura

```mermaid
flowchart LR
    A["Persona usuaria"] --> B["React Router 6"]
    B --> C{"ProtectedRoute"}
    C -->|"Sin token o expirado"| D["/login"]
    C -->|"Rol no permitido"| E["/home"]
    C -->|"Sesión y rol válidos"| F["Página"]
    F --> G["Hooks de dominio"]
    G --> H["services/api.js · Axios"]
    H -->|"REST + token"| I["HeartReach API"]
    F --> J["Socket.IO Client"]
    J <-->|"salas privadas"| K["HeartReach Socket"]
    G --> L["localStorage · authToken"]
```

### Estructura del proyecto

```text
.
├── routes.jsx                 # Definición de rutas + lazy loading + guards
├── index.html                 # Metadatos, favicon SVG, fuentes y Leaflet CSS
├── vite.config.js             # Manual chunks por familia de dependencias
├── src/
│   ├── main.jsx               # ReactDOM + BrowserRouter
│   ├── App.jsx                # ErrorBoundary, SmoothScroll, Toaster, Chat FAB
│   ├── index.css              # Sistema de diseño: tokens, reset, utilidades
│   ├── Pages/                 # AuthPage legado + estilos compartidos de auth
│   ├── components/
│   │   ├── Login.jsx          # Login y registro con panel visual
│   │   ├── ProtectedRoute.jsx # Guard por sesión, expiración y rol
│   │   ├── ErrorBoundary.jsx  # Fallback ante errores de render
│   │   ├── HomePage/          # Hero, mapa, how-to, impacto, testimonios, bento
│   │   ├── NavBar/ Footer/    # Navegación y cierre de marca
│   │   ├── Organization/      # Listado, detalle, edición, solicitud y estrellas
│   │   ├── UserProfile/       # Perfil de solo lectura
│   │   ├── UserEditProfile/   # Edición con avatar y habilidades
│   │   ├── Chat/              # ChatApp, botón flotante y estilos
│   │   ├── AdminPanel/        # Usuarios, admins y asociaciones
│   │   ├── Solicitudes/       # Aprobación de organizaciones
│   │   ├── AboutUs/           # Storytelling de marca
│   │   └── NotFound/          # 404
│   ├── volunteer/             # Listado, detalle y registro de voluntariados
│   ├── assets/                # Mapas, selector de ubicación, spinner, imágenes
│   ├── services/api.js        # 30+ funciones de API con Axios
│   ├── shared/
│   │   ├── hooks/             # 8 hooks de dominio
│   │   ├── motion/            # SmoothScroll, Reveal, PageTransition, etc.
│   │   ├── ui/                # Skeleton, Img, Tooltip, ConfirmDialog
│   │   └── validators/        # Validaciones de formularios
│   └── utils/auth.js          # Lectura de token y usuario desde localStorage
└── docs/
    ├── banner-frontend.svg    # Banner del README
    ├── preview-home.svg       # Vista conceptual de la home
    └── plans/                 # Planes de calidad, testing y despliegue
```

### Flujo de autenticación

```mermaid
sequenceDiagram
    autonumber
    participant P as Persona
    participant L as Login.jsx
    participant A as useAuth
    participant API as API /user/login
    participant LS as localStorage

    P->>L: usuario/email + contraseña
    L->>A: login(identifier, password)
    A->>API: POST con { username | email, password }
    API-->>A: { loggedUser, token }
    A->>LS: authToken + userLogued
    A-->>L: true
    L-->>P: navigate('/home')
    Note over L,API: Cada request posterior adjunta el token en Authorization
```

---

<a id="rutas"></a>

## 🗺️ Rutas

| Ruta | Acceso | Pantalla |
| :-- | :-- | :-- |
| `/` | Público | Redirige a `/login`. |
| `/login` | Público | Login y registro en un solo lugar. |
| `/home` | Público | Home editorial con hero, mapa, impacto y CTA. |
| `/AboutUs` | Público | Historia y diferenciadores. |
| `/organizations` | Público | Directorio de organizaciones aceptadas. |
| `/infoOrganization/:id` | Público | Detalle, voluntariados y reseñas. |
| `/userProfile` | Sesión | Perfil del usuario. |
| `/userEditProfile` | Sesión | Edición del perfil. |
| `/Chat` | Sesión | Mensajería. |
| `/infoVoluntering/:id` | Sesión | Detalle de un voluntariado + mapa. |
| `/VoluntersView` | Sesión | Listado de voluntariados. |
| `/SoliOrganization` | Sesión | Solicitud para registrar una organización. |
| `/VolunteerRegister` | `ADMIN-ASOCIATION` | Alta de voluntariado. |
| `/EditOrganization` | `ADMIN-ASOCIATION` | Edición de la organización. |
| `/Solicitudes` | `ADMIN` | Bandeja de solicitudes pendientes. |
| `/AdminPanel` | `ADMIN` | Gestión de usuarios y roles. |
| `*` | Público | 404 con navegación de regreso. |

Todas las vistas se cargan con `React.lazy` + `Suspense`; el fallback es un spinner de marca.

---

<a id="datos"></a>

## 🪝 Capa de datos

La UI no llama a Axios directamente: cada dominio tiene un hook que encapsula estado, carga, error y efectos.

| Hook | Responsabilidad | Endpoints principales |
| :-- | :-- | :-- |
| `useAuth` | Login, registro y persistencia de sesión. | `/user/login`, `/user/register` |
| `useVolunteer` | Tipos, listado, detalle, asignación y baja. | `/volu/*` |
| `useOrganization` | Organizaciones, detalle, voluntariados y edición. | `/org/*`, `/volu/*` |
| `useSoli` | Solicitudes pendientes y aprobación/denegación. | `/org/get/pending`, `/org/confirm`, `/org/deny` |
| `useSoliOrganization` | Formulario de solicitud de organización. | `/org/request` |
| `useAdminPanel` | Usuarios, admins y asociaciones en paralelo. | `/user/get`, `/user/getAdmins`, `/user/getAdminsAsociation` |
| `useSearch` | Búsqueda de personas y organizaciones. | `/user/search/users`, `/org/search/organizations` |
| `useChatData` | Contactos e historial de conversaciones. | `/user/contacts`, `/user/*Messages` |

`services/api.js` centraliza el cliente Axios, inyecta el token desde `localStorage` en cada request y normaliza las llamadas. Las funciones que fallan devuelven `{ error: true, e }` para que los hooks decidan cómo mostrar el error.

---

<a id="mapas"></a>

## 📍 Mapas

El mapa no es un adorno: es el corazón de la propuesta “cerca de ti”.

- **Leaflet + React-Leaflet** con tiles **CARTO Voyager** (sin API key).
- **Geolocalización** del navegador con fallback al centro de Ciudad de Guatemala (`14.6349, -90.5069`).
- **Radio de 50 km** calculado con `haversine-distance`; solo se muestran voluntariados dentro del círculo.
- **Marcadores propios** con `L.divIcon`: pin coral para voluntariados, pin verde para la persona.
- **Sidebar** con los resultados cercanos; al elegir uno, el mapa hace `flyTo` con animación.
- **Detalle**: mapa del punto de encuentro con un círculo de 1 km y geocodificación inversa vía **Nominatim** para mostrar la dirección.
- **Alta de voluntariado**: `LocationPicker` permite hacer clic en el mapa para fijar la ubicación exacta.
- **Lenis-friendly**: los contenedores usan `data-lenis-prevent` para que el scroll del mapa no pelee con el scroll suave global.

---

<a id="chat"></a>

## 💬 Chat en tiempo real

- **Socket.IO** sobre el mismo backend (`http://localhost:2690`).
- Salas deterministas: `[senderId, receiverId].sort().join('_')`, para que ambos participantes compartan sala sin importar quién inició.
- **Persistencia por REST** (`/user/userMessages/send` y `/user/privateMessages/send`) además del evento en vivo: el historial sobrevive a reconexiones.
- **Contactos** construidos a partir de conversaciones existentes (personas y organizaciones) y búsqueda global para iniciar una nueva.
- **UI**: sidebar de contactos, búsqueda, burbujas propias/ajenas, hora, skeletons, tooltip en el botón de enviar y vista responsive que oculta la sidebar al abrir una conversación.

---

<a id="rendimiento"></a>

## ⚡ Rendimiento

| Estrategia | Implementación |
| :-- | :-- |
| **Code splitting por ruta** | `React.lazy` en las 16 vistas + `Suspense` con spinner. |
| **Chunks por familia** | `vendor-react`, `vendor-map`, `vendor-motion`, `vendor-swiper`, `vendor-chat`. |
| **Imágenes** | Componente `Img` con blur-up, `loading="lazy"` y `decoding="async"`. |
| **Carga percibida** | Skeletons para tarjetas, filas de admin y contactos de chat. |
| **Animación bajo demanda** | `Reveal` solo anima si el observer existe y no hay `reduced-motion`. |
| **Scroll eficiente** | Un solo loop de Lenis sincronizado con el ticker de GSAP. |
| **Mapas** | `scrollWheelZoom={false}` y `data-lenis-prevent` para evitar secuestro del scroll. |

### Build de referencia

```text
✓ 593 modules transformed
✓ built in 3.22s

vendor-motion   198.93 kB │ gzip: 68.86 kB
vendor-react    161.97 kB │ gzip: 52.81 kB
vendor-map      155.49 kB │ gzip: 45.52 kB
index            99.48 kB │ gzip: 38.30 kB
vendor-swiper    69.55 kB │ gzip: 21.62 kB
HomePage         47.67 kB │ gzip: 15.45 kB
vendor-chat      40.16 kB │ gzip: 12.60 kB
```

---

<a id="instalacion"></a>

## 🚀 Puesta en marcha

### Requisitos

| Herramienta | Versión |
| :-- | :-- |
| Node.js | **20 LTS o superior** |
| npm | 10+ |
| Backend de HeartReach | [Repositorio](https://github.com/SethRoll3/HeartReach-backend) corriendo en `http://localhost:2690` |
| MongoDB | Activo (lo usa el backend) |

### 1 · Clonar e instalar

```bash
git clone https://github.com/SethRoll3/HeartReach-frontend.git
cd HeartReach-frontend
npm install
```

### 2 · Variables de entorno

Copia la plantilla y ajusta si es necesario:

```bash
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:2690
VITE_SOCKET_URL=http://localhost:2690
VITE_LOCALHOST_KEY="chat-app-current-user"
```

| Variable | Por defecto | Uso |
| :-- | :-- | :-- |
| `VITE_API_URL` | `http://localhost:2690` | Base URL del cliente Axios. |
| `VITE_SOCKET_URL` | `http://localhost:2690` | URL declarada para el socket. |
| `VITE_LOCALHOST_KEY` | `chat-app-current-user` | Variable heredada del chat; el código actual no la consume. |

### 3 · Levantar el frontend

```bash
npm run dev
```

Abre **http://localhost:5173**. El backend debe estar activo para login, datos y chat.

### 4 · Build de producción

```bash
npm run build
npm run preview
```

---

## 📜 Scripts

| Comando | Qué hace |
| :-- | :-- |
| `npm run dev` | Vite en modo desarrollo con HMR. |
| `npm run build` | Build optimizado en `dist/`. |
| `npm run preview` | Sirve el build localmente. |
| `npm run lint` | ESLint sobre `js/jsx` con `--max-warnings 0`. |

---

<a id="calidad"></a>

## 🧪 Calidad y estado actual

| Comprobación | Estado | Detalle |
| :-- | :--: | :-- |
| `npm run build` | ✅ | 593 módulos, build limpio en ~3,2 s. |
| Backend tests | ✅ | 4/4 pruebas de humo pasando. |
| `npm run lint` | ⚠️ | 118 errores y 6 warnings, concentrados en `react/prop-types` y variables sin usar. |
| Suite de tests del front | 🧩 | Existe `AuthPage.test.jsx`, pero el proyecto aún no tiene runner ni script de tests configurado. |

La app compila y se puede desplegar. Las brechas anteriores están priorizadas en el roadmap; no afectan el build, pero sí la consistencia del código a largo plazo.

---

<a id="roadmap"></a>

## 🧭 Deuda técnica y roadmap

### Prioridad alta

- [ ] **Conectar `EditOrganization` de verdad.** Hoy es un formulario visual sin estado ni llamada a la API, y la ruta `/EditOrganization` no recibe `:id`.
- [ ] **Eliminar el ID de organización hardcodeado** en `VolunteerRegister` (`665ab743…`) y obtenerlo del usuario autenticado.
- [ ] **Usar `VITE_SOCKET_URL`** en `ChatApp` en lugar de `http://localhost:2690` fijo.
- [ ] **Corregir `useSoliOrganization`**: `handleImagesChange` referencia `event` sin recibirlo como parámetro.
- [ ] **Cargar las reseñas de la organización correcta** en `InfoOrganization` (hoy usa `getRevew`, que trae todas).
- [ ] **Configurar Vitest + Testing Library** y un script `npm test`.

### Prioridad media

- [ ] Resolver los 118 errores de ESLint (empezar por `react/prop-types` y `no-unused-vars`).
- [ ] Purgar dependencias sin uso: `date-fns`, `emoji-picker-react`, `styled-components`, `uuid`, `web-vitals`, `scrollreveal`.
- [ ] Evitar fetch duplicado de voluntariados: `HomePage`, `VoluntersView` e `InfoVoluntering` instancian `useVolunteer` por separado.
- [ ] Añadir `aria-label` y estados de foco a los controles que aún dependen del icono.
- [ ] Convertir las imágenes grandes (`img1.jpg`, `ensalada-*.png`) a formatos optimizados o retirarlas si no se usan.
- [ ] Manejar estados vacíos y errores de red de forma unificada.

### Visión

- [ ] PWA instalable con soporte offline para el listado de voluntariados.
- [ ] Filtros por causa, distancia, fecha y disponibilidad en el mapa.
- [ ] Notificaciones push para recordatorios de actividades.
- [ ] Internacionalización (español / inglés) y modo oscuro.
- [ ] Historias de impacto con fotos reales de las jornadas.

---

<a id="equipo"></a>

## 👥 Equipo

<div align="center">

**Los Gauchitos**

`Boteo` · `Carlos` · `Itzep` · `Xitumul` · `Zabala`

Proyecto final · Desarrollo de aplicaciones web · Guatemala

</div>

---

<a id="licencia"></a>

## 📄 Licencia

Proyecto académico y de portafolio. El repositorio es privado y no concede una licencia explícita de uso comercial. Las fotografías de Unsplash, los iconos y las fuentes pertenecen a sus respectivos autores.

---

<div align="center">

### “Dona un día. Cambia una vida.”

<sub>Hecho con ❤️ y mucho café en Guatemala.</sub>

<br /><br />

<a href="#inicio">↑ Volver arriba</a>

</div>
