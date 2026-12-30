# enuila.dev

Portafolio personal (inglés en `/`, español en `/es/`). Astro estático, servido por Cloudflare.

## Completar contenido
- Todo el texto vive en `src/data/site.ts` (perfil, experiencia, certificaciones, pasatiempos) y `src/data/projects.ts` (casos de estudio y homelab).
- Lo que falta empieza con `TODO:` y se ve como un recuadro punteado naranja. Busca `TODO:` para encontrarlo todo.
- Foto: `public/foto.jpg` y en `site.ts` → `photo: "/foto.jpg"`.
- Capturas: `public/proyectos/<slug>/...` (solo con datos de prueba) y agrégalas en `gallery`.
- GitHub: se muestran solo repos **públicos**, leídos al construir y otra vez en el navegador. Para fijar el orden, edita `destacados` en `src/components/GitHub.astro`.

## Comandos
- `npm run dev` → http://localhost:4321
- `npm run build` → `dist/`

## Publicar en Cloudflare
1. Sube este repo a GitHub (puede ser público).
2. Cloudflare → Workers & Pages → Create → importar el repo. Build: `npm run build`, salida `dist` (ya está en `wrangler.jsonc`).
3. Custom domain: `enuila.dev` (y `www` redirige).
4. Correo `hello@enuila.dev`: Cloudflare → Email Routing → reenviar a tu Gmail.

## Privacidad
- Sin teléfono ni correo personal. Sin IPs, nombres de equipos, puertos ni mapa de red del homelab.
- Los proyectos privados se cuentan sin código.
