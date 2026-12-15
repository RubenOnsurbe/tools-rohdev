# CLAUDE.md — tools.rohdev.es

## Qué es este proyecto

Landing page de **tools.rohdev.es**, un hub de herramientas web gratuitas creado por Ruben Onsurbe (rohdev.es). Reúne utilidades para desarrolladores, técnicos de sistemas y usuarios en general. Cada herramienta vive en su propio subdominio (por ejemplo, qr.rohdev.es).

**Mensaje principal:** todo se procesa en tu navegador. Ningún dato sale de tu equipo.
Sin registro, sin anuncios, sin cookies de seguimiento.

**Idioma y tono:** todo el contenido en español. Tono técnico, cercano y directo.

## Stack

- Astro + TailwindCSS
- Despliegue en Vercel
- Sitio 100 % estático: sin backend ni base de datos
- Búsqueda y filtros de herramientas en el cliente

## Identidad de marca (obligatorio)

La identidad visual debe ser **la misma que la de rohdev.es**: paleta de colores, tipografías, logo, iconografía, espaciados y estilo de componentes. tools.rohdev.es tiene que parecer una sección más de la web principal, no un sitio aparte.

- Reutiliza el estilo **HUD / terminal** de rohdev.es:
  - Coordenadas decorativas tipo `X:0000 Y:0000` y etiquetas `SCAN` en las esquinas o los bordes de las secciones.
  - Bloques de terminal con prompt `$`, por ejemplo `$ tools --list` en el hero.
  - Etiquetas de estado en mayúsculas con punto indicador, igual que `ONLINE · DISPONIBLE PARA TRABAJAR`. En las tarjetas: `ONLINE` para las disponibles y `EN DESARROLLO` para las próximas.
- Tarjetas de herramientas con el mismo estilo que las tarjetas de proyectos de rohdev.es: icono, título, descripción y etiquetas, con el mismo borde, fondo y efecto al pasar el ratón.
- Botones iguales que los de rohdev.es (LinkedIn, GitHub, Descargar CV…).
- Logo de rohdev.es (`rdev-logo`) junto al texto "tools".
- Imagen Open Graph de 1200×630 con el mismo estilo que la `og-image` de rohdev.es.
- Si rohdev.es tiene modo claro y oscuro, replica su comportamiento; si no, usa el mismo modo que la web principal.
- Los colores, fuentes y estilos comunes van en un preset de Tailwind o en variables CSS compartidas con rohdev.es, para que un cambio de marca se aplique a los dos sitios a la vez.
- Repositorio de referencia para la marca: https://github.com/RubenOnsurbe/porfolio-dev. Toma de ahí los colores, las fuentes y los estilos exactos; no los inventes.

| Token | Valor |
|---|---|
| Color primario | #0ea5e9 |
| Color de acento | #8b5cf6 |
| Fondo | #050810 |
| Texto | #FFFFFF |
| Fuente de títulos | Onest 700 |
| Fuente de texto | Onest |
| Fuente monoespaciada | JetBrains Mono (400 y 500) |

Si la plantilla admite un segundo acento, usa el rosa #ec4899, que es el color con el que acaba el degradado de marca de 135°.

## Estructura de la página

1. **Cabecera:** logo "rohdev / tools", enlace a rohdev.es, conmutador de tema (si aplica) y enlace a GitHub.
2. **Hero:**
   - Título: "Herramientas que respetan tus datos"
   - Subtítulo: "Utilidades gratuitas para desarrollo, sistemas y seguridad. Todo se ejecuta en tu navegador."
   - Buscador grande que filtra herramientas en tiempo real (atajo de teclado `/`).
   - Tres insignias: "100 % en el navegador", "Sin registro", "Código abierto".
3. **Filtros por categoría (chips):** Todas · Desarrollo · Sistemas y redes · Seguridad · Imagen y documentos.
4. **Rejilla de tarjetas:** icono, nombre, descripción de una línea, categoría, subdominio (en monoespaciada) y estado. Las tarjetas "Próximamente" van atenuadas y sin enlace.
5. **Cómo funciona / privacidad**, en tres columnas:
   - "Procesado local": todo el cálculo ocurre en JavaScript dentro de tu navegador.
   - "Sin rastreo": sin analítica invasiva ni cookies de terceros.
   - "Transparente": código abierto en GitHub para que puedas revisarlo.
6. **¿Echas algo en falta?:** invitación a proponer herramientas con enlace a GitHub Issues o al formulario de contacto de rohdev.es.
7. **Pie:** "Hecho por Ruben Onsurbe · rohdev.es", enlaces a GitHub y LinkedIn, enlace a /privacidad y año.

## Herramientas

La lista vive en un archivo de datos (`src/data/tools.json` o una colección de Astro). Para añadir una herramienta o cambiar su estado se edita solo ese archivo, nunca los componentes.

| Nombre | Subdominio | Categoría | Descripción | Estado |
|---|---|---|---|---|
| QR | qr.rohdev.es | Imagen y documentos | Genera códigos QR personalizados | Disponible |
| Wifi QR | wifi.rohdev.es | Imagen y documentos | QR para compartir tu wifi y tarjeta imprimible | Próximamente |
| Contraseñas | pass.rohdev.es | Seguridad | Generador con medidor de entropía | Próximamente |
| Subredes | ip.rohdev.es | Sistemas y redes | Calculadora IPv4/IPv6 | Próximamente |
| Cabeceras de correo | mailheader.rohdev.es | Seguridad | Analiza SPF, DKIM, DMARC y el recorrido de un email | Próximamente |
| DNS | dns.rohdev.es | Sistemas y redes | Consulta registros y diagnostica el correo | Próximamente |
| Cabeceras de seguridad | headers.rohdev.es | Seguridad | Puntúa CSP, HSTS y más | Próximamente |
| JWT | jwt.rohdev.es | Desarrollo | Decodifica y valida tokens | Próximamente |
| JSON | json.rohdev.es | Desarrollo | Formatea, valida y convierte | Próximamente |
| Cron | cron.rohdev.es | Desarrollo | Traduce expresiones cron a lenguaje natural | Próximamente |
| Hash | hash.rohdev.es | Seguridad | Calcula hashes de archivos sin subirlos | Próximamente |
| Imágenes | img.rohdev.es | Imagen y documentos | Comprime, convierte y quita metadatos EXIF | Próximamente |
| PDF | pdf.rohdev.es | Imagen y documentos | Une, divide y rota PDFs | Próximamente |

## Seguridad y resiliencia (alineado con ISO 27001) — obligatorio

Todo cambio debe respetar estas reglas:

- **Cabeceras de seguridad** en `vercel.json`:
  - `Content-Security-Policy` estricta (sin `'unsafe-inline'` ni `'unsafe-eval'` si es posible; `frame-ancestors 'none'`)
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` restrictiva (cámara, micrófono, geolocalización, etc. desactivados)
- **Sin recursos de terceros:** nada de CDNs, Google Fonts ni scripts externos. Fuentes, iconos y scripts autoalojados.
- **Analítica:** ninguna, o una respetuosa con la privacidad y sin cookies (por ejemplo, Vercel Analytics).
- **Sin datos de usuarios:** no se recoge, guarda ni envía información personal. Si alguna vez hace falta, se documenta antes y se actualiza /privacidad.
- **Secretos:** nunca en el código ni en el repositorio. Solo variables de entorno de Vercel.
- **Dependencias:** las mínimas imprescindibles, vigiladas con Dependabot. No añadir una dependencia sin justificarla.
- **CI:** workflow de GitHub Actions que instale, compile y pase Lighthouse antes de desplegar. Si falla, no se despliega.
- **Errores controlados:** página 404 propia. Los enlaces "Próximamente" nunca apuntan a subdominios inexistentes.
- **Página /privacidad** que explique en lenguaje claro que no se recogen datos.

## Calidad

- Responsive desde móvil.
- Accesibilidad: contraste WCAG AA, navegación con teclado, foco visible, etiquetas ARIA en el buscador y los filtros, `prefers-reduced-motion` respetado en las animaciones HUD.
- SEO: `title` y `description` propios, Open Graph, datos estructurados (`WebSite` + `ItemList`), `sitemap.xml` y `robots.txt`.
- Rendimiento: sin dependencias pesadas, iconos SVG en línea, imágenes en WebP/AVIF. Objetivo: Lighthouse cercano a 100 en todas las categorías.

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo
npm run build     # compilar para producción
npm run preview   # previsualizar la compilación
```

## Reglas para Claude

- Antes de crear componentes o estilos nuevos, revisa si ya existen en porfolio-dev y reutilízalos.
- No cambies la identidad de marca ni inventes colores o fuentes: si falta un valor, pregunta.
- No añadas servicios externos, trackers ni dependencias sin preguntar primero.
- Mantén todo el contenido visible en español.
- Comprueba que `npm run build` funciona antes de dar una tarea por terminada.

## Mapa del proyecto

- `src/data/tools.json`: fuente única de herramientas y categorías. Cambiar estado aquí, nunca en componentes.
- `src/pages/index.astro`: hero, buscador, chips, rejilla, JSON-LD y el script cliente de filtros (`/` como atajo).
- `src/pages/privacidad.astro`, `src/pages/404.astro`: páginas fijas.
- `src/layouts/Layout.astro`: `<head>`, SEO/OG, fuentes autoalojadas (Onest, JetBrains Mono), cabecera y pie.
- `src/components/`: `Header`, `Footer`, `ToolCard` (tarjeta; «Próximamente» sin enlace), `ToolIcon` (SVG en línea).
- `src/styles/global.css`: clases de marca (`tool-card`, `status`, `chip`, `btn`, `hud-grid`). Animaciones solo con `prefers-reduced-motion: no-preference`.
- `tailwind.config.mjs`: preset de marca (colores, fuentes). Valores de `porfolio-dev/docs/BRAND.md`.
- `astro.config.mjs`: `inlineStylesheets: never` y `assetsInlineLimit: 0` para que la CSP no necesite `unsafe-inline`.
- `vercel.json`: cabeceras de seguridad (CSP, HSTS, Permissions-Policy…).
- `public/`: `rdev-logo.webp`, `brand/monogram.svg`, `brand/og-image.svg`, `robots.txt`.
- `.github/workflows/ci.yml` + `.lighthouserc.json`: build y Lighthouse antes de desplegar. `.github/dependabot.yml`.
- Pendiente: `public/brand/og-image.png` (1200×630) no existe; la meta `og:image` ya lo apunta.
- Pendiente: el enlace de GitHub apunta al perfil `RubenOnsurbe` hasta que exista repo propio.
- Sitemap: `@astrojs/sitemap` fijado a `~3.1.6` (las versiones 3.7+ fallan con Astro 4).