# SPEC 01 — Home fiel al feed del prototipo

> **Status:** Implemented
> **Depends on:** —
> **Date:** 2026-12-03
> **Objective:** Replicar la pantalla `feed.dc.html` como home (`/`) con datos mock, shell responsive y enlaces inertes, sin autenticación ni base de datos.

## Scope

**In:**

- Sustituir el boilerplate de `app/page.tsx` por el feed del prototipo.
- Reproducir sidebar de 248px, contenido de 760px, tipografías, colores, radios, sombras, iconos y copy exactos.
- Cargar Fredoka y Nunito con `next/font/google`.
- Vista responsive completa: top bar + drawer por debajo de `lg` (1024px).
- Datos mock tipados para header, maestra y los tres posts.
- Shell reutilizable mediante el route group `app/(app)/`, para que las futuras pantallas hereden sidebar/topbar.
- Enlaces a pantallas inexistentes como elementos inertes y accesibles.
- Verificación visual con Playwright en desktop y móvil; capturas en `.playwright-mcp/`.

**Out of scope (for future specs):**

- Autenticación, sesiones, permisos o roles.
- Base de datos, API routes, server actions, persistencia.
- Funcionalidad real de likes, comentarios, editar, crear publicación o subir fotos.
- Pantallas `Niños`, `Avisos`, `Mi cuenta`, `Crear publicación`, `Detalle` y `Foto`.
- Fecha dinámica, i18n, dark mode, notificaciones.
- Nuevas dependencias (iconos, componentes, animaciones).

## Naming conventions

- Identificadores en inglés; copy visible en español.
- Variables CSS por **rol**, no por color: `--color-accent`, no `--color-coral`.
- Strings ya formateados para mostrar llevan sufijo `Label`: `timeLabel`, `audienceLabel`.
- Conteos llevan sufijo `Count`: `likeCount`, `commentCount`, `childCount`.
- Booleanos empiezan con `is` o `has`: `isAvailable`, `isDrawerOpen`.
- Colecciones en plural y elementos en singular: `posts` → `post`.
- Props con nombre de dominio: `header`, `post`, `navItem`, `teacher`; nunca `data`, `item` o `type`.
- Sin abreviaturas salvo `id` y `url`.

## Data model

Tipos separados de los datos para que los componentes no importen contenido mock.

### `types/teacher.ts`

```ts
export interface Teacher {
  fullName: string;
  firstName: string;
  roleLabel: string;
  initial: string;
}
```

### `types/feed.ts`

```ts
export type PostKind = "achievement" | "activity" | "announcement";

export type PostAuthor =
  | { kind: "child"; name: string; initial: string }
  | { kind: "announcement"; name: string; icon: "megaphone" };

export interface FeedPost {
  id: string;
  author: PostAuthor;
  kind: PostKind;
  timeLabel: string;          // "14:20"
  publishedByLabel: string;   // "publicado por vos"
  audienceLabel: string;      // "familia de Mateo" | "toda la sala"
  message: string;
  likeCount: number;
  commentCount: number;
  photoPlaceholder?: { label: string };
}

export interface FeedHeaderData {
  organizationName: string;   // "Guardería"
  roomName: string;           // "Sala Soles"
  greeting: string;           // "Buenas, Caro"
  childCount: number;         // 12
  dateLabel: string;          // "martes 17 jun"
}

export interface FeedData {
  header: FeedHeaderData;
  posts: FeedPost[];
}
```

### `config/brand.ts`

```ts
export const brand = {
  name: "OpenDayCare",
  roomName: "Sala Soles",
} as const;
```

### `data/current-teacher.ts`

Mock de la sesión actual, separado del feed porque el shell también lo necesita:

```ts
import type { Teacher } from "@/types/teacher";

export const currentTeacher: Teacher = {
  fullName: "Caro Giménez",
  firstName: "Caro",
  roleLabel: "Maestra · Soles",
  initial: "C",
};
```

### `data/feed.ts`

```ts
import { brand } from "@/config/brand";
import type { FeedData } from "@/types/feed";

export const feedData: FeedData = {
  header: {
    organizationName: "Guardería",
    roomName: brand.roomName,
    greeting: "Buenas, Caro",
    childCount: 12,
    dateLabel: "martes 17 jun",
  },
  posts: [
    {
      id: "mateo-achievement",
      author: { kind: "child", name: "Mateo", initial: "M" },
      kind: "achievement",
      timeLabel: "14:20",
      publishedByLabel: "publicado por vos",
      audienceLabel: "familia de Mateo",
      message:
        "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
      likeCount: 3,
      commentCount: 1,
    },
    {
      id: "mateo-activity",
      author: { kind: "child", name: "Mateo", initial: "M" },
      kind: "activity",
      timeLabel: "09:40",
      publishedByLabel: "publicado por vos",
      audienceLabel: "familia de Mateo",
      message:
        "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
      likeCount: 5,
      commentCount: 2,
      photoPlaceholder: { label: "Foto · pintando con témperas" },
    },
    {
      id: "general-announcement",
      author: { kind: "announcement", name: "Anuncio general", icon: "megaphone" },
      kind: "announcement",
      timeLabel: "07:50",
      publishedByLabel: "publicado por vos",
      audienceLabel: "toda la sala",
      message:
        "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
      likeCount: 8,
      commentCount: 0,
    },
  ],
};
```

Los colores y etiquetas del badge se derivan de `kind` en `PostCard`, no se guardan en los datos.

## Design tokens

En `app/globals.css`, dentro de `@theme inline`. Los nombres describen el rol, no el color.

### Superficies y bordes

| Token | Valor | Uso |
|---|---|---|
| `--color-page-background` | `#F6ECDF` | Fondo de página |
| `--color-surface` | `#FFFDF9` | Sidebar y tarjetas |
| `--color-border` | `#ECE0D0` | Bordes principales |
| `--color-border-strong` | `#E7DAC8` | Divisor de sección |
| `--color-border-subtle` | `#F0E6D8` | Borde del footer de post |
| `--color-scrollbar-thumb` | `#E4D6C4` | Thumb del scrollbar |
| `--color-photo-placeholder-background` | `#F4ECE1` | Fondo del placeholder |
| `--color-photo-placeholder-border` | `#DBCDBA` | Borde dashed del placeholder |
| `--color-photo-placeholder-text` | `#B0A290` | Icono/texto del placeholder |

### Texto

| Token | Valor | Uso |
|---|---|---|
| `--color-heading` | `#3F362E` | Títulos y texto principal |
| `--color-body` | `#4A4038` | Cuerpo de posts |
| `--color-muted` | `#94887B` | Metadatos |
| `--color-subtle` | `#A89A8B` | Texto secundario |
| `--color-nav` | `#6E6359` | Nav inactiva |
| `--color-label` | `#8A7C6D` | Label “PUBLICADO HOY” |

### Marca y acciones

| Token | Valor | Uso |
|---|---|---|
| `--color-brand-start` | `#F8C3A8` | Inicio del gradiente del logo |
| `--color-brand-end` | `#F2937A` | Fin del gradiente del logo |
| `--color-accent` | `#E0654A` | Likes / iconos activos |
| `--color-accent-strong` | `#D9583C` | Nav activa / eyebrow |
| `--color-link` | `#C5503A` | Enlaces “Editar” |
| `--color-accent-soft` | `#FBE3D8` | Fondo nav activa |
| `--color-cta-start` | `#F4977E` | Inicio del gradiente CTA |
| `--color-cta-end` | `#EE8164` | Fin del gradiente CTA |

### Avatares y badges

| Token | Valor | Uso |
|---|---|---|
| `--color-avatar-teacher-background` | `#F2937A` | Avatar de la maestra |
| `--color-avatar-child-background` | `#A9D9E8` | Avatar de Mateo |
| `--color-avatar-child-text` | `#1F7A93` | Inicial de Mateo |
| `--color-badge-achievement-background` | `#CFEBD8` | Badge Logro |
| `--color-badge-achievement-text` | `#3E9B6C` | Texto/punto Logro |
| `--color-badge-activity-background` | `#C7E7F1` | Badge Actividad |
| `--color-badge-activity-text` | `#2E89A6` | Texto/punto Actividad |
| `--color-badge-announcement-background` | `#CCD8F4` | Badge Anuncio / avatar de anuncio |
| `--color-badge-announcement-text` | `#4E72C8` | Texto/punto Anuncio |

### Sombras y radios

| Token | Valor | Uso |
|---|---|---|
| `--shadow-card` | `0 4px 16px -12px rgba(120,90,60,.5)` | Tarjetas de post |
| `--shadow-composer` | `0 4px 14px -10px rgba(120,90,60,.4)` | Composer |
| `--shadow-cta` | `0 8px 18px -8px rgba(238,129,100,.75)` | Botón “Nueva publicación” |
| `--radius-nav` | `12px` | Items de navegación |
| `--radius-cta` | `14px` | CTA |
| `--radius-composer` | `18px` | Composer |
| `--radius-card` | `20px` | Tarjetas de post |
| `--radius-pill` | `999px` | Badges y avatares |

Fuentes: `--font-sans: var(--font-nunito)` y `--font-display: var(--font-fredoka)`.

Tipografía sin cambios entre breakpoints: h1 30px Fredoka 600; autor 16.5px Fredoka 600; cuerpo 15.5px/1.55; labels 12.5px/800 con `letter-spacing: .8px`; nav 14.5px; badges 12px/800; footer 14px/700.

## Component architecture

```text
app/
├─ layout.tsx                 # <html>, fuentes, metadata
├─ globals.css                # tokens + base
└─ (app)/                     # route group: la URL sigue siendo /
   ├─ layout.tsx              # <AppShell>{children}</AppShell>
   └─ page.tsx                # home → feed

components/
├─ layout/
│  ├─ app-shell.tsx           # "use client": estado del drawer
│  ├─ sidebar.tsx             # <aside> desktop
│  ├─ sidebar-content.tsx     # logo + CTA + nav + perfil (compartido)
│  ├─ mobile-topbar.tsx       # logo + hamburguesa
│  ├─ mobile-drawer.tsx       # overlay + panel + Escape/scroll lock
│  ├─ nav-link.tsx            # activo / inerte / Link futuro
│  ├─ page-container.tsx      # max-w 760 + paddings responsive
│  └─ logo.tsx
├─ feed/
│  ├─ feed-header.tsx
│  ├─ feed-composer.tsx
│  ├─ post-card.tsx
│  ├─ post-badge.tsx
│  └─ photo-placeholder.tsx
└─ ui/
   ├─ avatar.tsx
   ├─ section-divider.tsx
   └─ icons.tsx

config/
├─ brand.ts                   # nombre y sala
└─ navigation.tsx             # PRIMARY_NAV: label, href, icono, isAvailable

data/
├─ current-teacher.ts         # mock de sesión actual
└─ feed.ts                    # feedData: header + posts

types/
├─ feed.ts
└─ teacher.ts
```

### Responsabilidades

| Archivo | Responsabilidad |
|---|---|
| `app/layout.tsx` | Fuentes Fredoka/Nunito, `lang="es"`, metadata y fondo base |
| `app/(app)/layout.tsx` | Renderiza `<AppShell>`; no conoce datos del feed |
| `app/(app)/page.tsx` | Server Component: compone header, composer y lista de posts |
| `app/globals.css` | Tokens, base y scrollbar del prototipo |
| `components/layout/app-shell.tsx` | Único límite client: estado del drawer y cierre al cruzar `lg` |
| `components/layout/sidebar-content.tsx` | Contenido compartido entre sidebar desktop y drawer |
| `components/layout/nav-link.tsx` | Decide `Link` vs `span` inerte según `isAvailable` |
| `components/feed/post-card.tsx` | Tarjeta de post; compone avatar, badge, cuerpo, foto y acciones |
| `components/feed/post-badge.tsx` | Traduce `PostKind` a label y colores |
| `components/ui/avatar.tsx` | Avatar por variante/tamaño; inicial o icono |
| `components/ui/icons.tsx` | SVGs inline del prototipo como componentes |
| `config/navigation.tsx` | Única fuente de los 4 destinos y su disponibilidad |

### Contratos principales

```ts
// components/layout/app-shell.tsx
"use client";
function AppShell({ children }: { children: React.ReactNode })

// components/layout/sidebar.tsx
function Sidebar({
  activeNavId,
  teacher,
}: {
  activeNavId: NavId;
  teacher: Teacher;
})

// components/layout/sidebar-content.tsx
function SidebarContent({
  activeNavId,
  teacher,
  onNavigate,
  onClose,
}: {
  activeNavId: NavId;
  teacher: Teacher;
  onNavigate?: () => void;
  onClose?: () => void;       // solo en el drawer
})

// components/layout/mobile-drawer.tsx
function MobileDrawer({
  isOpen,
  onClose,
  activeNavId,
  teacher,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeNavId: NavId;
  teacher: Teacher;
})

// components/layout/mobile-topbar.tsx
function MobileTopbar({
  isDrawerOpen,
  onOpenDrawer,
}: {
  isDrawerOpen: boolean;
  onOpenDrawer: () => void;
})

// components/layout/nav-link.tsx
function NavLink({
  navItem,
  isActive,
  onNavigate,
}: {
  navItem: NavItem;
  isActive: boolean;
  onNavigate?: () => void;
})

// components/layout/page-container.tsx
function PageContainer({ children }: { children: React.ReactNode })

// components/feed/feed-header.tsx
function FeedHeader({ header }: { header: FeedHeaderData })

// components/feed/feed-composer.tsx
function FeedComposer({ teacher }: { teacher: Teacher })

// components/feed/post-card.tsx
function PostCard({ post }: { post: FeedPost })

// components/feed/post-badge.tsx
function PostBadge({ kind }: { kind: PostKind })

// components/feed/photo-placeholder.tsx
function PhotoPlaceholder({ label }: { label: string })

// components/ui/avatar.tsx
type AvatarProps =
  | { variant: "teacher" | "child"; size: AvatarSize; initial: string }
  | { variant: "announcement"; size: AvatarSize; icon: React.ReactNode }
```

### Navegación

```ts
// config/navigation.tsx
export type NavId = "feed" | "children" | "notices" | "account";

export interface NavItem {
  id: NavId;
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
  isAvailable: boolean;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { id: "feed", label: "Feed", href: "/", icon: HomeIcon, isAvailable: true },
  { id: "children", label: "Niños", href: "/ninos", icon: ChildrenIcon, isAvailable: false },
  { id: "notices", label: "Avisos", href: "/avisos", icon: BellIcon, isAvailable: false },
  { id: "account", label: "Mi cuenta", href: "/mi-cuenta", icon: UserIcon, isAvailable: false },
];
```

### Flujo de datos

```text
types/feed.ts ──────────────┐
data/feed.ts ───────────────┼─► app/(app)/page.tsx ─► FeedHeader
                            │                       ├─► FeedComposer
                            │                       └─► PostCard[]
types/teacher.ts ───────────┤
data/current-teacher.ts ────┼─► app-shell.tsx ─► Sidebar / MobileDrawer
                            │
config/navigation.tsx ──────┴─► SidebarContent ─► NavLink
```

### Reglas de composición

- Mover `app/page.tsx` a `app/(app)/page.tsx`. **No dejar ambos**: colisionan en la ruta `/`.
- El layout no importa `data/feed.ts`; solo `currentTeacher`, `brand` y `navigation`.
- `Avatar` y `PostBadge` son los únicos que traducen variante/kind a colores. Los datos no contienen clases ni hex.
- Los enlaces no disponibles se renderizan como `span aria-disabled="true"`, sin `href="#"` y sin foco de teclado. “Feed” activo usa `aria-current="page"`.
- El drawer cierra con backdrop, `Escape`, botón de cierre y al cruzar a `≥1024px`; restaura el scroll y devuelve el foco a la hamburguesa.
- Tailwind v4: usar `bg-linear-to-b` / `bg-linear-to-br` (no `bg-gradient-*`).
- Sin barriles `index.ts`, sin contexto global y sin nuevas dependencias.

### Layout y comportamiento responsive

- **Desktop `≥1024px`:** aside `sticky` de 248px y `h-screen`; main con scroll propio; contenido `max-w-[760px]`, padding `34px 40px 80px`.
- **Móvil `<1024px`:** sidebar oculta; top bar sticky con logo y hamburguesa; contenido con padding lateral de 20px (32px desde `sm`); scroll normal del documento.
- **Drawer:** ancho 280px (`max-w-[85vw]`), overlay oscuro, incluye CTA, los 4 enlaces y el perfil. `role="dialog"`, `aria-modal="true"` y `aria-label="Menú de navegación"`.
- **Scrollbar:** 10px, thumb `--color-scrollbar-thumb`, borde transparente de 3px, solo donde aplique.
- **Foco visible:** anillo `accent-strong` con offset `surface` en hamburguesa, cierre y enlaces futuros.
- Sin animaciones adicionales ni estados hover inventados, salvo los que ya trae el prototipo.

## Implementation plan

1. Crear `types/`, `data/` y `config/` con los nombres de dominio; actualizar `app/globals.css` con tokens y `app/layout.tsx` con Fredoka/Nunito, `lang="es"` y metadata. Verificar `npm run dev` y `npx tsc --noEmit`.
2. Crear `components/ui/icons.tsx`, `avatar.tsx` y `section-divider.tsx`. Verificar que compilan.
3. Crear el shell: `app-shell.tsx`, `sidebar.tsx`, `sidebar-content.tsx`, `nav-link.tsx`, `logo.tsx`, `mobile-topbar.tsx`, `mobile-drawer.tsx` y `page-container.tsx`; agregar `app/(app)/layout.tsx` con una página placeholder.
4. Crear `feed-header.tsx`, `feed-composer.tsx`, `post-badge.tsx`, `photo-placeholder.tsx` y `post-card.tsx`.
5. Reemplazar la página placeholder por `app/(app)/page.tsx` con el feed desde `data/feed.ts` y eliminar `app/page.tsx` para evitar la colisión de rutas.
6. Ajustar accesibilidad y responsive: foco del drawer, `Escape`, backdrop, scroll lock, cierre al cruzar `lg` y overflow horizontal.
7. Verificar con Playwright en `1440×900`, `390×844` y `360×800`; comparar contra `references/screenshots/feed.png`, corregir diferencias y ejecutar `npm run lint`, `npx next typegen && npx tsc --noEmit` y `npm run build`.

## Acceptance criteria

- [x] `/` muestra el feed completo sin errores en consola.
- [x] El route group no cambia la URL: la home sigue siendo `/` y no hay rutas duplicadas.
- [x] En `1440×900` se ven sidebar de 248px, contenido de 760px y los tres posts con el copy exacto.
- [x] En `390×844` y `360×800` no hay scroll horizontal; sidebar oculta y top bar visible.
- [x] La hamburguesa abre el drawer; backdrop, `Escape` y el botón de cierre lo cierran; el body no scrollea mientras está abierto.
- [x] Al cruzar a `≥1024px`, el drawer se cierra y el scroll del body se restaura.
- [x] Al cerrar el drawer, el foco vuelve a la hamburguesa.
- [x] “Feed” aparece activo con `aria-current="page"`; los demás destinos son inertes, no navegan ni producen 404.
- [x] No existe ningún `href="#"` en la pantalla.
- [x] Se ven Fredoka y Nunito; no queda Geist ni Arial en la UI.
- [x] Los componentes de dominio reciben `header`, `post`, `navItem` o `teacher`; no hay props llamadas `data`, `item` o `type`.
- [x] Todos los colores, sombras y radios salen de tokens; no hay hex sueltos en componentes.
- [x] Fondo `#F6ECDF`, tarjetas `#FFFDF9`, bordes `#ECE0D0`, badges y avatares con los hex del prototipo.
- [x] El placeholder de foto mide 200px de alto y conserva borde dashed y label.
- [x] `npm run lint`, `npx next typegen && npx tsc --noEmit` y `npm run build` pasan.
- [x] Capturas finales guardadas en `.playwright-mcp/` (desktop y móvil).
- [x] No se agregaron dependencias ni rutas nuevas.

## Decisions

- **Sí:** responsive completo con drawer desde `lg` (1024px). Lo eligió el usuario.
- **Sí:** solo se ajusta el layout en móvil; tamaños de fuente, radios y colores quedan idénticos.
- **Sí:** route group `(app)` para que el shell persista y las futuras pantallas no lo dupliquen.
- **Sí:** separación `layout` / `feed` / `ui`, con `SidebarContent` compartido entre desktop y drawer.
- **Sí:** `currentTeacher` separado de `data/feed.ts` para no acoplar el layout al contenido del feed.
- **Sí:** navegación centralizada en `config/navigation.tsx` con flag `isAvailable`.
- **Sí:** tokens por rol (`--color-accent`, `--color-heading`) en lugar de nombres por color.
- **Sí:** strings formateados con sufijo `Label`, conteos con `Count` y booleanos con `is`.
- **Sí:** datos mock tipados; facilita reemplazarlos por DB después.
- **Sí:** `next/font/google` para autohospedar las fuentes y evitar layout shift.
- **Sí:** Tailwind con tokens + valores arbitrarios; no se crea `tailwind.config`.
- **Sí:** SVGs inline; no se instala librería de iconos.
- **Sí:** enlaces inertes con semántica deshabilitada; no se crean stubs de pantallas.
- **Sí:** fecha “martes 17 jun” y copy literal del prototipo; sin lógica de fecha.
- **No:** nombres de color en tokens (`--color-coral`, `--color-cream`) o props genéricas (`data`, `item`).
- **No:** dark mode, animaciones, likes/comentarios funcionales, autenticación o persistencia.
- **No:** barriles `index.ts`, contexto global o estado fuera de `AppShell`.

## Risks

| Risk | Mitigation |
|---|---|
| Dejar `app/page.tsx` y `app/(app)/page.tsx` a la vez | Eliminar el archivo raíz en el mismo paso en que se crea el del route group |
| `next/font/google` requiere red en build para descargar fuentes | Verificar `npm run build` con red; si falla, cachear o cambiar a `<link>` en otro spec |
| El layout termina importando datos del feed y rompe la separación server/client | Solo `currentTeacher`, `brand` y `navigation` cruzan al shell |
| Un token semántico mal mapeado cambia varios componentes a la vez | Mantener el mapa token → valor en `globals.css` y comparar capturas después de cada paso |
| Tailwind preflight altera márgenes/line-height del HTML original | Comparar con capturas y fijar valores explícitos en los componentes |
| Drawer con scroll lock y foco mal resueltos | Probar teclado, `Escape`, backdrop y resize cruzando `lg` |
| Fidelidad visual subjetiva | Aceptación basada en capturas a 1440×900 y 390×844 contra `references/screenshots/feed.png` |

## What is **not** in this spec

- Autenticación, base de datos o API.
- Likes, comentarios, edición, creación de publicaciones o subida de fotos.
- Las demás pantallas del prototipo.
- Fecha dinámica, dark mode, i18n o tests automatizados.
