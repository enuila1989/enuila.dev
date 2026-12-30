# enuila.dev

Portafolio personal (inglés en `/`, español en `/es/`). Astro estático, servido por Cloudflare.

## Completar contenido
- El texto fijo vive en `src/data/site.ts` (perfil, experiencia, pasatiempos) y `src/data/projects.ts` (casos de estudio y homelab).
- Lo que falta empieza con `TODO:` y se ve como un recuadro punteado naranja. Busca `TODO:` para encontrarlo todo.
- Capturas: `public/proyectos/<slug>/...` (solo con datos de prueba) y agrégalas en `gallery`.
- GitHub: se muestran solo repos **públicos**, leídos al construir y otra vez en el navegador. Para fijar el orden, edita `destacados` en `src/components/GitHub.astro`.

## Foto, CV y certificados (R2, fuera del repo)
Lo que cambia seguido **no** está en este repo: vive en el bucket R2 `enuila-dev-media` y se actualiza sin commit ni deploy (tarda hasta 1 minuto).
- Sube los archivos al bucket con el nombre que quieras (ej. `foto.jpg`, `cv.pdf`, `insignias/aws-saa.png`). Solo son fijos el bucket `enuila-dev-media` y `contenido.json`.
- CV: `"cv": "cv.pdf"` sirve para los dos idiomas; si algún día tienes uno en español, usa `{ "en": "cv-en.pdf", "es": "cv-es.pdf" }`.
- Sube `contenido.json` con la forma de [`contenido.ejemplo.json`](contenido.ejemplo.json). Los nombres de archivo son relativos al bucket.
- El Worker (`worker/index.ts`) sirve los archivos en `/media/…` y rellena la portada (`/` y `/es/`). Si falta algo, queda el recuadro `TODO`.
- **Todo lo del bucket es público** vía `/media/`. Solo se sirven jpg, png, webp, avif, gif y pdf; `contenido.json` no se sirve directo.
- Los enlaces de verificación deben ser `https://`. Las insignias se suben al bucket (la CSP no permite imágenes externas).

Desde la terminal: `npx wrangler r2 object put enuila-dev-media/foto.jpg --file foto.jpg --remote`.

## Comandos
- `npm run dev` → http://localhost:4321
- `npm run build` → `dist/`

## Publicar en Cloudflare
1. Sube este repo a GitHub (puede ser público).
2. Cloudflare → R2 → crear el bucket `enuila-dev-media` (antes del primer deploy con el Worker).
3. Cloudflare → Workers & Pages → Create → importar el repo. Build: `npm run build`, deploy: `npx wrangler deploy`.
4. Custom domain: `enuila.dev` (y `www` redirige).
5. Correo `hello@enuila.dev`: Cloudflare → Email Routing → reenviar a tu Gmail.

## Privacidad
- Sin teléfono ni correo personal. Sin IPs, nombres de equipos, puertos ni mapa de red del homelab.
- Los proyectos privados se cuentan sin código.
