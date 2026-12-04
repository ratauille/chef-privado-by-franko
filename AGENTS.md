# Instrucciones para agentes · Chef Franko Salgado

Lee este archivo completo antes de tocar nada. Responde a Franko en español.

## 1. Datos del proyecto

| Qué | Valor |
|---|---|
| Negocio / marca | **Chef Franko Salgado** (chef privado). No usar "Chef 4 You", "Chef4You" ni "Franko Private Chef" en textos visibles. |
| Repositorio | `ratauille/chef-privado-by-franko` (GitHub) |
| Rama única de trabajo | **`live-2026-11-04`**. Nunca `master`, `main`, `update-menus-precios` ni `integracion-rediseno-menus` (ya integradas, no usar). |
| Carpeta local (Windows) | `C:\Users\frank\OneDrive\Desktop\chef privado by frankosalgado` |
| Firebase | proyecto `chef-privado`, sitio `chef-privado`, Hosting clásico (`public: dist`). No usar App Hosting. |
| Dominio | https://chef4youbyfranko.com (el dominio no cambia aunque la marca sí) |
| WhatsApp | +52 322 160 6843 |
| Stack | React 18 + Vite + TypeScript + Tailwind 4, prerender estático (`scripts/prerender.mjs`), Cloud Functions en `functions/` |

## 2. Antes de empezar (siempre)

```powershell
cd "C:\Users\frank\OneDrive\Desktop\chef privado by frankosalgado"
git fetch origin
git checkout live-2026-11-04
git pull
git status
```
- Si `git status` muestra cambios que no son tuyos, **detente y pregunta** a Franko. No los descartes.
- Si `git pull` da conflicto, **no lo resuelvas a ciegas**: avisa a Franko con la lista de archivos.
- Otro agente (Claude en la nube) también trabaja en esta rama. Por eso: `git pull` antes de empezar y `git push` en cuanto termines cada cambio. No crees ramas nuevas.

## 3. Hacer un cambio

1. Cambios pequeños y enfocados en lo que Franko pidió.
2. Todo texto visible va en **inglés y español** (`src/lib/i18n.tsx` o los objetos `copy` de cada página).
3. Verificar:
   ```powershell
   npm ci            # solo si cambió package-lock.json
   npm test          # calculadora de cotizaciones (4 pruebas)
   npm run build     # compila y genera las 28 páginas estáticas
   ```
   El build debe terminar sin errores y listar `Prerendered /...` para las 28 páginas públicas más `/admin`.
4. Commit en una sola línea clara (qué y por qué) y `git push origin live-2026-11-04`.

## 4. Publicar (requiere aprobación de Franko)

```powershell
npx firebase-tools hosting:channel:deploy preview --project chef-privado
```
- Da a Franko el enlace del preview y **espera su "aprobado"** antes de producción.
- El preview muestra `x-robots-tag: noindex` y SEO bajo en Lighthouse: **es normal**, Firebase lo pone en todos los previews.
- Solo con aprobación explícita:
  ```powershell
  npx firebase-tools hosting:clone chef-privado:preview chef-privado:live
  ```
- **Cloud Functions** (`firebase deploy --only functions`) solo si Franko lo pide.
- **No** configures publicación automática, llaves de servicio ni secretos sin que Franko lo pida.

## 5. Reglas de contenido (no negociables)

- **Fotos y videos: solo reales de Franko.** Nada de Unsplash, stock ni imágenes generadas por IA. Si falta una foto, déjalo sin imagen y avisa.
- **Reseñas: solo reales y palabra por palabra**, con nombre o inicial, ciudad y fecha, y la fuente (Airbnb, Google, Take a Chef). Nunca inventes ni "mejores" reseñas, credenciales, premios o cifras.
- Las descripciones de los platillos deben coincidir con lo que muestra su foto.
- **Precios vigentes** (no cambiar sin orden de Franko):
  - Menús: Essential desde US$95, Signature desde US$120, Chef's Table desde US$145 por persona.
  - **Mínimo US$500 por evento**; la Cena Romántica para Dos (US$320 por pareja) está exenta.
  - Rib-eye en piedra de sal (Choice, Black Angus, Wagyu): "precio según peso y grado del corte", sin monto fijo.
  - Tipo de cambio en `src/lib/contactConfig.ts` (`FX_MXN_PER_USD`).
- Programa de concierges: 10% del total del evento, por transferencia después del evento.

## 6. Diseño y marca

- Paleta Riviera: verde mar `#0f4446`, verde profundo `#0b2a2b`, arena `#f1ece3` / `#e9d3a8`, bronce `#8c6a3e`, tinta `#122b2c`.
- Tipografías: Instrument Serif (títulos) e Instrument Sans (texto), servidas localmente con `@fontsource`. No agregar Google Fonts.
- Sello: monograma **FS Editorial** (`brand/monograma/`). Guía de marca en `brand/README.md`.
- Portada: `src/components/HomePage.tsx` + `src/styles/home.css`. Fondo animado de la banda final: `src/components/ShaderBackground.tsx`.
- Todo movimiento debe respetar `prefers-reduced-motion`.

## 7. Mapa del código

| Qué | Dónde |
|---|---|
| Rutas y páginas | `src/App.tsx` (rutas `/es/...` se resuelven a la versión en inglés) |
| Textos EN/ES | `src/lib/i18n.tsx` |
| Menús y precios | `src/components/MenuPage.tsx`, `src/lib/contactConfig.ts` |
| Calculadora (admin) | `src/lib/quoteCalculator.ts` + `test-quote-calculator.ts` |
| Títulos y descripciones SEO | `src/lib/pageMetadata.ts` **y** `scripts/prerender.mjs` (mantener ambos iguales) |
| Concierges | `src/components/ConciergePage.tsx`, PDFs en `public/concierge/` |
| Formularios / leads | `src/lib/leadApi.ts` (reCAPTCHA + Functions + respaldo) |
| Hosting, rutas y caché | `firebase.json` |
| Mapa del sitio | `public/sitemap.xml` |
| Mensajes de WhatsApp y textos de perfiles | `brand/whatsapp-respuestas.md`, `brand/textos-perfiles.md` |
| Fotos y video para Google Business | `brand/google-business/` (ver `LEEME.md`) |
| Enlace para pedir reseñas en Google | https://g.page/r/CYuA3jWlm9zMEBM/review |
| Analítica y píxeles | `index.html`: GA4, Google Ads `AW-18238345793`, GTM y Meta Pixel `2595513537587839` (carga diferida). Eventos: `contact_whatsapp`/`Contact` (clic a WhatsApp), `generate_lead`/`Lead` (formularios) |

**Página nueva** = ruta en `src/App.tsx` + metadatos en `pageMetadata.ts` y `prerender.mjs` (EN y ES, más su par en `alternates` para hreflang) + rewrite en `firebase.json` + URL en `public/sitemap.xml`.

**Imágenes nuevas**: formato `.webp`, versión de escritorio y `-mobile` (480 px), nombre con hash de 8 caracteres (ej. `plato-1a2b3c4d.webp`) para que la caché de un año aplique. Enlaces internos siempre con barra final (`/galeria/`).

## 8. Conocido y aceptado

- `npm audit` muestra 4 vulnerabilidades altas de `@grpc/grpc-js` (dentro de Firebase, solo servidor). **No** ejecutes `npm audit fix --force`: bajaría Firebase a la v9 y rompería los formularios.
- Vite advierte del tamaño del paquete de Firebase: es informativo.

## 9. Pendientes de Franko (no hacer sin su orden)

- Aprobar el preview y pasar a producción.
- Enviar `https://chef4youbyfranko.com/sitemap.xml` en Google Search Console.
- Crear/actualizar Google Business con el nombre **Chef Franko Salgado**.
- Aviso de privacidad: faltan datos legales (responsable y domicilio).
- **Después del 1 de enero:** quitar la franja de temporada `cfs-holiday` de `src/components/HomePage.tsx` (la página de Navidad/Año Nuevo puede quedarse para la próxima temporada).
