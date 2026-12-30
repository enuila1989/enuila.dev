import type { L } from "./site";

/**
 * Proyectos (casos de estudio). Lo privado se cuenta sin código:
 * problema, arquitectura, decisiones y resultados. Nunca IPs, nombres
 * internos, datos de clientes ni detalles que ayuden a atacar algo.
 */
export interface Project {
  slug: string;
  name: string;
  tagline: L;
  summary: L;
  kind: L;
  year: string;
  url?: string;
  /** Solo si el repo es PÚBLICO. */
  repo?: string;
  visibility: "private" | "public";
  /** Colores del mosaico: [fondo claro, fondo oscuro, acento]. */
  tone: { from: string; to: string; ink: string };
  stack: string[];
  metrics: { value: string; label: L }[];
  challenge: L;
  approach: L[];
  results: L[];
  lessons: L;
  /** Capturas en public/proyectos/<slug>/... (con datos de prueba). */
  gallery: { src: string; alt: L }[];
  featured?: boolean;
}

const todo = (es: string, en = es): L => ({ en: `TODO: ${en}`, es: `TODO: ${es}` });

export const projects: Project[] = [
  {
    slug: "inviteme",
    name: "InviteMe.date",
    tagline: { en: "Digital invitations, made unforgettable.", es: "Invitaciones digitales inolvidables." },
    summary: {
      en: "A multi-tenant SaaS for weddings, quinceañeras and birthdays: themed invitation worlds, guest lists, RSVP and WhatsApp delivery, with white-label portals for resellers.",
      es: "SaaS multiinquilino para bodas, XV años y cumpleaños: mundos temáticos, lista de invitados, confirmación y envío por WhatsApp, con portales de marca blanca para revendedores.",
    },
    kind: { en: "SaaS · Founder & sole engineer", es: "SaaS · Fundador e ingeniero único" },
    year: "2026",
    url: "https://inviteme.date",
    visibility: "private",
    tone: { from: "#0b1726", to: "#050e1a", ink: "#f1bf5b" },
    stack: ["Next.js 16", "React", "TypeScript", "Tailwind v4", "PostgreSQL", "Drizzle", "Auth0", "Stripe", "Cloudflare R2", "Resend", "Vercel", "Sentry", "Doppler", "Playwright"],
    metrics: [
      { value: "3,700+", label: { en: "automated tests", es: "pruebas automatizadas" } },
      { value: "8", label: { en: "themed worlds", es: "mundos temáticos" } },
      { value: "59", label: { en: "database migrations", es: "migraciones de base de datos" } },
      { value: "$0", label: { en: "monthly hosting", es: "hosting mensual" } },
    ],
    challenge: {
      en: "Invitations in El Salvador still travel as PDFs over WhatsApp. Hosts lose track of who's coming, and wedding planners need their own brand. The product had to feel magical for guests and stay boringly reliable for hosts, on free-tier infrastructure.",
      es: "En El Salvador las invitaciones todavía viajan como PDF por WhatsApp. El anfitrión pierde la cuenta de quién viene y los organizadores de bodas necesitan su propia marca. El producto tenía que sentirse mágico para los invitados y ser aburridamente confiable para el anfitrión, en infraestructura gratuita.",
    },
    approach: [
      {
        en: "Two apps sharing one schema: the public site and platform, and an internal back-office that keeps exact copies of the schema, verified in CI.",
        es: "Dos apps con un solo esquema: el sitio público y la plataforma, y un backoffice interno que mantiene copias exactas del esquema, verificadas automáticamente.",
      },
      {
        en: "Draft vs. published versions, credits and plans, co-hosts with granular permissions, RSVP deadlines and manual responses, all audited.",
        es: "Versión borrador y publicada, créditos y planes, coanfitriones con permisos finos, fecha límite de confirmación y respuestas manuales, todo auditado.",
      },
      {
        en: "White-label portals per reseller on their own subdomain or domain, with tenant isolation enforced in a single session context.",
        es: "Portales de marca blanca por revendedor en su subdominio o dominio, con aislamiento entre inquilinos aplicado en un único contexto de sesión.",
      },
      {
        en: "Built with a team of AI agents I orchestrate: specialists work in isolated git worktrees, and every change passes code and security review before I integrate and deploy.",
        es: "Construido con un equipo de agentes de IA que orquesto: los especialistas trabajan en worktrees aislados y cada cambio pasa revisión de código y de seguridad antes de que yo lo integre y despliegue.",
      },
    ],
    results: [
      { en: "~2,600 unit, ~380 integration and ~770 end-to-end tests run before every release.", es: "~2,600 pruebas unitarias, ~380 de integración y ~770 de extremo a extremo antes de cada entrega." },
      { en: "Secret scanning, SAST and an independent security review on every feature that touches auth or personal data.", es: "Escaneo de secretos, SAST y revisión de seguridad independiente en cada función que toca autenticación o datos personales." },
      todo("primeros clientes, invitaciones enviadas o confirmaciones recibidas", "first customers, invitations sent or RSVPs received"),
    ],
    lessons: {
      en: "Serverless and Postgres need explicit pooling and timeouts; free tiers are a design constraint, not an afterthought; and AI agents are only as good as the review gates around them.",
      es: "Serverless y Postgres necesitan pool y timeouts explícitos; el plan gratuito es una restricción de diseño, no un detalle; y los agentes de IA valen lo que valen las compuertas de revisión que los rodean.",
    },
    gallery: [],
    featured: true,
  },
  {
    slug: "legal-sv",
    name: "Legal SV",
    tagline: { en: "Software for notaries in El Salvador.", es: "Software para notarios de El Salvador." },
    summary: {
      en: "A SaaS that verifies identity documents and typesets notarial deeds to the exact legal grid, ready to print on official protocol sheets.",
      es: "SaaS que verifica documentos de identidad y compone escrituras notariales con la cuadrícula legal exacta, listas para imprimir en hojas de protocolo.",
    },
    kind: { en: "SaaS · Founder", es: "SaaS · Fundador" },
    year: "2026",
    url: todo("URL pública").en,
    visibility: "private",
    tone: { from: "#13261f", to: "#0a1611", ink: "#9fd8b8" },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Auth0", "Didit KYC", "pdf-lib", "Web Workers", "Vercel"],
    metrics: [
      { value: "24", label: { en: "lines per page, to the legal grid", es: "líneas por página, cuadrícula legal" } },
      { value: "—", label: todo("otra métrica (notarios, escrituras impresas…)", "another metric") },
    ],
    challenge: todo("el problema de los notarios que resuelve", "the notary problem it solves"),
    approach: [
      {
        en: "Identity verification with document OCR, liveness and face match, handed off from desktop to phone with a QR code.",
        es: "Verificación de identidad con OCR del documento, prueba de vida y comparación facial, pasando del escritorio al teléfono con un código QR.",
      },
      {
        en: "A layout engine that parses DOCX files and typesets them on a 24-line grid with front/back margins and page numbers written in words.",
        es: "Un motor que lee archivos DOCX y los compone en una cuadrícula de 24 líneas con márgenes de frente y vuelto y folios en letras.",
      },
    ],
    results: [todo("resultado"), todo("resultado")],
    lessons: todo("lo que aprendiste", "what you learned"),
    gallery: [],
    featured: true,
  },
  {
    slug: "argus",
    name: "ARGUS",
    tagline: { en: "One console to watch everything.", es: "Una consola para vigilarlo todo." },
    summary: {
      en: "A private, read-only operations console that collects health from every provider my apps depend on and raises low-noise alerts.",
      es: "Consola de operaciones privada y de solo lectura que reúne la salud de cada proveedor del que dependen mis apps y lanza alertas con poco ruido.",
    },
    kind: { en: "Internal platform · SRE", es: "Plataforma interna · SRE" },
    year: "2026",
    visibility: "private",
    tone: { from: "#1c1c1e", to: "#0d0d0f", ink: "#ffb340" },
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Drizzle", "Cloudflare Workers", "Auth0", "Slack", "Ed25519"],
    metrics: [
      { value: "10", label: { en: "provider connectors", es: "conectores de proveedores" } },
      { value: "0", label: { en: "write permissions", es: "permisos de escritura" } },
    ],
    challenge: {
      en: "Running several products alone means a dozen dashboards: Vercel, Supabase, Sentry, Auth0, Stripe, Cloudflare. I wanted one place, least privilege, and alerts I would actually act on.",
      es: "Llevar varios productos solo significa una docena de paneles: Vercel, Supabase, Sentry, Auth0, Stripe, Cloudflare. Quería un solo lugar, privilegio mínimo y alertas que de verdad atendiera.",
    },
    approach: [
      {
        en: "Read-only adapters per provider with scoped tokens, timeouts, bounded retries and a multi-layer sanitizer tested with canary secrets.",
        es: "Adaptadores de solo lectura por proveedor con tokens acotados, timeouts, reintentos limitados y un sanitizador de varias capas probado con secretos canario.",
      },
      {
        en: "A Cloudflare Worker scheduler with signed calls, and an alert state machine (OK → FIRING → RESOLVED) with dedupe and cooldowns.",
        es: "Un programador en Cloudflare Workers con llamadas firmadas y una máquina de estados de alertas (OK → FIRING → RESOLVED) con deduplicación y enfriamiento.",
      },
      {
        en: "An open app standard: each app exposes a signed health endpoint the console can verify.",
        es: "Un estándar abierto para apps: cada app expone un endpoint de salud firmado que la consola puede verificar.",
      },
    ],
    results: [todo("resultado"), todo("resultado")],
    lessons: todo("lo que aprendiste", "what you learned"),
    gallery: [],
    featured: true,
  },
  {
    slug: "crm-sv",
    name: "CRM.SV",
    tagline: { en: "Conversations that sell.", es: "Conversaciones que venden." },
    summary: {
      en: "A multi-company CRM with a shared inbox for WhatsApp, Instagram and Messenger, a visual bot-flow editor and integrations.",
      es: "CRM multiempresa con bandeja compartida para WhatsApp, Instagram y Messenger, editor visual de flujos de bot e integraciones.",
    },
    kind: { en: "SaaS · Founder", es: "SaaS · Fundador" },
    year: "2026",
    visibility: "private",
    tone: { from: "#211a33", to: "#120e1f", ink: "#c4a7ff" },
    stack: ["Hono", "Next.js 16", "React Flow", "Supabase Postgres", "Row-Level Security", "Cloudflare Workers", "Auth0", "Resend"],
    metrics: [{ value: "RLS", label: { en: "tenant isolation in the database", es: "aislamiento por empresa en la base" } }],
    challenge: todo("el problema que resuelve", "the problem it solves"),
    approach: [
      {
        en: "Tenant isolation in Postgres with row-level security, durable jobs and an outbox for messages and email.",
        es: "Aislamiento por empresa en Postgres con seguridad por fila, trabajos durables y un outbox para mensajes y correos.",
      },
      {
        en: "A flow engine with drafts and published versions, human handoff and each channel's 24-hour messaging window.",
        es: "Un motor de flujos con borrador y versión publicada, paso a humano y la ventana de 24 horas de cada canal.",
      },
    ],
    results: [todo("resultado")],
    lessons: todo("lo que aprendiste", "what you learned"),
    gallery: [],
  },
  {
    slug: "agent-team",
    name: "Agent Orchestration",
    tagline: { en: "A software team made of AI agents.", es: "Un equipo de software hecho de agentes de IA." },
    summary: {
      en: "The harness behind my products: a lead agent classifies work by complexity, assigns specialists by model and effort, and integrates only what passed review.",
      es: "El arnés detrás de mis productos: un agente líder clasifica el trabajo por complejidad, asigna especialistas por modelo y esfuerzo, e integra solo lo que pasó revisión.",
    },
    kind: { en: "Tooling · AI engineering", es: "Herramientas · Ingeniería con IA" },
    year: "2026",
    visibility: "private",
    tone: { from: "#0f2233", to: "#08131d", ink: "#6cc4ff" },
    stack: ["Claude Code", "Subagents", "Git worktrees", "Hooks", "Python", "Obsidian"],
    metrics: [
      { value: "40+", label: { en: "specialist agents", es: "agentes especialistas" } },
      { value: "C0–C4", label: { en: "complexity matrix", es: "matriz de complejidad" } },
    ],
    challenge: {
      en: "One person, several products. I needed throughput without giving up the review discipline of a real engineering team.",
      es: "Una persona, varios productos. Necesitaba rendimiento sin perder la disciplina de revisión de un equipo de ingeniería real.",
    },
    approach: [
      {
        en: "Every task gets a note with complexity, owner, model and effort; specialists never push, deploy or migrate.",
        es: "Cada tarea tiene una nota con complejidad, dueño, modelo y esfuerzo; los especialistas nunca hacen push, deploy ni migraciones.",
      },
      {
        en: "Reviewers receive the diff, not the conclusion. Hooks log every delegation and guard against destructive commands.",
        es: "Los revisores reciben el diff, no la conclusión. Los hooks registran cada delegación y frenan comandos destructivos.",
      },
    ],
    results: [todo("resultado")],
    lessons: todo("lo que aprendiste", "what you learned"),
    gallery: [],
  },
];

export const homelab = {
  tone: { from: "#101418", to: "#06080a", ink: "#7ee0c3" },
  summary: {
    en: "A rack at home where I run virtualization, containers, storage and monitoring, and rehearse the same practices I use at work.",
    es: "Un rack en casa donde corro virtualización, contenedores, almacenamiento y monitoreo, y ensayo las mismas prácticas que uso en el trabajo.",
  } as L,
  /** Sin IPs, VLANs, puertos, nombres de host ni el mapa exacto de la red. */
  hardware: [todo("equipo 1 (modelo, CPU, RAM)"), todo("equipo 2"), todo("almacenamiento / NAS"), todo("red (router, switch, AP)")],
  services: [todo("hipervisor (ej. Proxmox)"), todo("Kubernetes / Docker"), todo("monitoreo (Prometheus, Grafana)"), todo("backups"), todo("acceso remoto seguro (ej. Tailscale)")],
  practices: [
    { en: "Infrastructure as code for everything I can.", es: "Infraestructura como código para todo lo que se puede." },
    { en: "Dashboards and alerts before I call something done.", es: "Tableros y alertas antes de dar algo por terminado." },
    todo("otra práctica"),
  ],
  gallery: [] as { src: string; alt: L }[],
};
