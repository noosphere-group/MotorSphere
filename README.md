# MotorSphere · Frontend

Base de la aplicación web del demo de MotorSphere (issue #9). Incluye el layout responsive, la navegación y las rutas con estados iniciales, usando datos de ejemplo.

> **Demo:** los datos de esta versión son de ejemplo y están marcados como DEMO. No son cotizaciones, disponibilidad ni compatibilidad verificadas. Todavía no hay conexión con Supabase ni con proveedores.

## Requisitos

- Node.js 20.9 o superior
- npm

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # opcional: el valor por defecto ya es "demo"
npm run dev
```

Abre http://localhost:3000.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build generado |
| `npm run lint` | Revisa el código con ESLint |
| `npm run typecheck` | Verifica los tipos con TypeScript |

## Rutas

| Ruta | Estado actual |
|---|---|
| `/` | Inicio con aviso de demo |
| `/garaje` | Lista de vehículos de ejemplo. Alta y edición pendientes (#3) |
| `/buscar` | Estado inicial. Requiere vehículo activo (#3) y búsqueda (#4) |
| `/comparacion` | Estado inicial. Requiere ofertas (#5 y #6) |

## Decisiones técnicas

- **Framework: Next.js (App Router) con TypeScript.** Vercel lo detecta por defecto, así que el despliegue no requiere configuración especial. Alternativa descartada: Vite + React (SPA), que necesita reescrituras de rutas para funcionar en Vercel.
- **Estilos: CSS propio.** No se usan Tailwind ni librerías de componentes, para no añadir dependencias fuera de alcance.
- **Gestor de paquetes: npm.** `package-lock.json` se versiona.
- **Calidad: TypeScript en modo estricto y ESLint**, como parte de la base.
- **Identidad visual: monocromática y editorial.** La interfaz usa negro, blanco y grises, con jerarquía tipográfica y líneas de ficha técnica. No se cargan fuentes ni componentes externos.

## Identidad de marca

- El logo proporcionado se conserva como PNG transparente en `public/brand/` y se usa en el encabezado y la portada.
- `src/app/icon.png` utiliza el emblema en blanco y negro como icono de la aplicación.
- La etiqueta DEMO y los estados de ejemplo siguen la misma paleta monocromática.

## Capa de servicios y datos de demo

- `src/lib/motorsphere/tipos.ts`: tipos del dominio. Es un **borrador** que debe alinearse con el contrato del issue #8.
- `src/lib/motorsphere/servicio.ts`: interfaz `ServicioMotorSphere` y selección de la fuente de datos.
- `src/lib/motorsphere/fixtures.ts`: datos de ejemplo. Cada registro tiene `esDemo: true` y se muestra con la etiqueta DEMO.

La UI no importa Supabase ni SDKs de proveedores. Para conectar la API acordada, implementa `ServicioMotorSphere` en un adaptador nuevo y agrégalo en `obtenerServicio()`.

## Variables de entorno

| Variable | Valor por defecto | Descripción |
|---|---|---|
| `NEXT_PUBLIC_DATA_SOURCE` | `demo` | Fuente de datos de la UI. Por ahora solo se acepta `demo`. |

Las variables `NEXT_PUBLIC_*` son visibles en el navegador, así que no pongas secretos ahí. La service role key de Supabase nunca debe llegar al frontend.

## Despliegue en Vercel

Importa el repositorio en Vercel; el framework Next.js se detecta automáticamente. Los pasos completos de Vercel y Supabase se documentarán en el issue #7.
