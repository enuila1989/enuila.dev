/**
 * Worker de enuila.dev.
 *
 * Lo que se actualiza seguido (foto, CV, certificados) NO vive en el repo
 * público: está en el bucket R2 «enuila-dev-media».
 *  - /media/<archivo>  → sirve imágenes y PDF del bucket.
 *  - Portadas (/ y /es/) → rellena foto, CV y certificados leyendo
 *    contenido.json del bucket. Si falta algo, queda lo que trae el HTML.
 *
 * Todo lo que subas al bucket es PÚBLICO a través de /media/: no subas nada
 * privado. Solo se sirven jpg, jpeg, png, webp, avif, gif y pdf.
 */

interface Env {
  ASSETS: Fetcher;
  MEDIA: R2Bucket;
}

interface Cert {
  nombre: string;
  emisor: string;
  url?: string;
  insignia?: string;
}

interface Contenido {
  foto?: string;
  /** Foto con el fondo quitado (PNG o WebP con transparencia) para la portada. */
  recorte?: string;
  /** Un solo PDF para ambos idiomas ("cv.pdf") o uno por idioma ({ en, es }). */
  cv?: string | { en?: string; es?: string };
  certificaciones?: Cert[];
}

const TIPOS: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  pdf: "application/pdf",
};
const CLAVE_VALIDA = /^[a-z0-9][a-z0-9._/-]*$/i;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Ruta de un archivo del bucket, o null si el nombre no es válido. */
const media = (clave: unknown) =>
  typeof clave === "string" && CLAVE_VALIDA.test(clave) && !clave.includes("..") ? `/media/${clave}` : null;

const https = (url: unknown) => (typeof url === "string" && /^https:\/\/[^\s"<>]+$/.test(url) ? url : null);

async function servirMedia(clave: string, env: Env, req: Request): Promise<Response> {
  const ext = clave.split(".").pop()?.toLowerCase() ?? "";
  const tipo = TIPOS[ext];
  if (!tipo || !CLAVE_VALIDA.test(clave) || clave.includes("..") || clave === "contenido.json") {
    return new Response("No encontrado", { status: 404 });
  }
  const obj = await env.MEDIA.get(clave, { onlyIf: req.headers });
  if (!obj) return new Response("No encontrado", { status: 404 });
  const h = new Headers({
    "Content-Type": tipo,
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
    ETag: obj.httpEtag,
  });
  if (!("body" in obj)) return new Response(null, { status: 304, headers: h });
  return new Response(req.method === "HEAD" ? null : obj.body, { headers: h });
}

// contenido.json se lee como mucho una vez por minuto en cada instancia.
let cache: { hasta: number; datos: Contenido | null } = { hasta: 0, datos: null };

async function leerContenido(env: Env): Promise<Contenido | null> {
  if (Date.now() < cache.hasta) return cache.datos;
  let datos: Contenido | null = null;
  try {
    const obj = await env.MEDIA.get("contenido.json");
    if (obj) datos = (await obj.json()) as Contenido;
  } catch {
    datos = null; // JSON roto: se muestra lo que trae el HTML.
  }
  cache = { hasta: Date.now() + 60_000, datos };
  return datos;
}

function rellenar(res: Response, c: Contenido): Response {
  const foto = media(c.foto);
  const certs = Array.isArray(c.certificaciones) ? c.certificaciones.filter((x) => x && typeof x.nombre === "string") : [];

  let rw = new HTMLRewriter();
  const recorte = media(c.recorte);
  if (recorte || foto) {
    rw = rw.on('[data-c="recorte"]', {
      element(el) {
        const alt = esc(el.getAttribute("data-alt") ?? "");
        // Sin recorte se usa la foto normal dentro del anillo.
        const html = recorte
          ? `<img src="${recorte}" alt="${alt}" fetchpriority="high" />`
          : `<img class="is-photo" src="${foto}" alt="${alt}" fetchpriority="high" />`;
        el.setInnerContent(html, { html: true });
      },
    });
  }
  if (certs.length) {
    rw = rw.on('[data-c="certs"]', {
      element(el) {
        const verificar = el.getAttribute("data-verify") ?? "Verify";
        const items = certs.map((x) => {
          const ins = media(x.insignia);
          const url = https(x.url);
          return [
            "<li>",
            ins ? `<img class="cred-badge" src="${ins}" alt="" width="40" height="40" loading="lazy" />` : "",
            `<strong>${esc(x.nombre)}</strong>`,
            typeof x.emisor === "string" ? `<span class="muted small">${esc(x.emisor)}</span>` : "",
            url ? `<a class="small link-arrow" href="${esc(url)}" target="_blank" rel="noopener">${esc(verificar)}</a>` : "",
            "</li>",
          ].join("");
        });
        el.setInnerContent(items.join(""), { html: true });
      },
    });
  }
  rw = rw.on('[data-c="cv"]', {
    element(el) {
      const lang = el.getAttribute("data-lang") === "es" ? "es" : "en";
      const cv = media(typeof c.cv === "string" ? c.cv : c.cv?.[lang]);
      if (!cv) return;
      const label = esc(el.getAttribute("data-label") ?? "CV");
      el.setInnerContent(`<a class="link-arrow" href="${cv}" target="_blank" rel="noopener">${label}</a>`, { html: true });
    },
  });

  const out = rw.transform(res);
  const h = new Headers(out.headers);
  h.delete("ETag"); // el cuerpo cambió
  return new Response(out.body, { status: out.status, headers: h });
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/media/")) {
      if (req.method !== "GET" && req.method !== "HEAD") return new Response(null, { status: 405 });
      return servirMedia(decodeURIComponent(url.pathname.slice("/media/".length)), env, req);
    }

    const res = await env.ASSETS.fetch(req);
    if (!res.ok || !(res.headers.get("Content-Type") ?? "").includes("text/html")) return res;
    const c = await leerContenido(env);
    return c ? rellenar(res, c) : res;
  },
} satisfies ExportedHandler<Env>;
