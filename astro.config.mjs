// @ts-check
import { defineConfig } from "astro/config";

// Sitio estático: Cloudflare sirve la carpeta dist/ tal cual (ver wrangler.jsonc).
export default defineConfig({
  site: "https://enuila.dev",
  trailingSlash: "ignore",
  build: { format: "directory" },
});
