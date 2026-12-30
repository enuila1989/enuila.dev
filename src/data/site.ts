/**
 * Todo el contenido del sitio vive aquí y en projects.ts, en inglés y español.
 *
 * Espacios por completar: cualquier texto que empiece con "TODO:" se muestra
 * como un recuadro punteado (solo se ve en `npm run dev` y en el build
 * mientras exista). Busca "TODO:" para encontrar lo que falta.
 */

export type Lang = "en" | "es";
export type L = Record<Lang, string>;

export const profile = {
  name: "Enrique Nuila",
  fullName: "Manuel Enrique Nuila",
  initials: "EN",
  /** Pon la foto en public/foto.jpg y cambia esto a "/foto.jpg". */
  photo: null as string | null,
  location: { en: "San Salvador, El Salvador", es: "San Salvador, El Salvador" } as L,
  github: "enuila1989",
  linkedin: "https://www.linkedin.com/in/enrique-n-62260b1ba/",
  /** Correo con Cloudflare Email Routing (reenvía a tu Gmail sin exponerlo). */
  email: "hello@enuila.dev",
  cv: { en: "TODO: enlace al CV en PDF (public/cv-en.pdf)", es: "TODO: enlace al CV en PDF (public/cv-es.pdf)" } as L,
};

export const ui = {
  en: {
    nav: { about: "About", work: "Projects", homelab: "Homelab", experience: "Experience", contact: "Contact" },
    langSwitch: "Español",
    langHref: "/es/",
    heroEyebrow: "Senior Cloud Architect & Site Reliability Engineer",
    heroTitle: "Reliable systems.\nBuilt to last.",
    heroLead:
      "13+ years in technology. I design, run and automate cloud platforms on AWS, Azure and GCP, and I build my own products end to end.",
    heroCta: "See my work",
    heroCta2: "Get in touch",
    stats: [
      { value: "13+", label: "years in technology" },
      { value: "~200", label: "servers migrated to AWS" },
      { value: "30%", label: "AWS cost reduction" },
      { value: "3", label: "cloud certifications" },
    ],
    aboutEyebrow: "About",
    aboutTitle: "From network cables to Kubernetes.",
    aboutBody: [
      "I started as a telecommunications engineer designing campus Wi‑Fi and enterprise networks. Today I work as a Cloud Architect & SRE at Matillion, defining SLOs, scaling Kubernetes workloads and leading observability migrations.",
      "Outside of work I build products: invitation platforms, tools for notaries, monitoring consoles and a homelab where I try everything first.",
      "TODO: una frase personal (qué te mueve, qué buscas: empleo, clientes, colaboraciones).",
    ],
    skillsTitle: "What I work with",
    workEyebrow: "Projects",
    workTitle: "Things I've built.",
    workLead: "Some are open source. Others are private products, shown here as case studies.",
    readCase: "Read the case study",
    visit: "Visit",
    privateCode: "Private code",
    openSource: "Open source",
    homelabEyebrow: "Homelab",
    homelabTitle: "My own small data center.",
    homelabLead: "Where I test ideas before they reach production.",
    homelabCta: "Explore the homelab",
    githubEyebrow: "Open source",
    githubTitle: "On GitHub.",
    githubLead: "Public repositories, updated live from GitHub.",
    githubAll: "View profile",
    githubEmpty: "More public repositories coming soon.",
    experienceEyebrow: "Experience",
    experienceTitle: "Where I've worked.",
    certsTitle: "Certifications",
    educationTitle: "Education",
    hobbiesEyebrow: "Beyond the terminal",
    hobbiesTitle: "When I'm not on call.",
    contactEyebrow: "Contact",
    contactTitle: "Let's build something reliable.",
    contactLead: "Open to conversations about SRE, cloud architecture and product engineering.",
    copy: "Copy",
    copied: "Copied",
    downloadCv: "Résumé (PDF)",
    footer: "Designed and built by Enrique Nuila.",
    back: "All projects",
    stackTitle: "Stack",
    highlightsTitle: "Highlights",
    challengeTitle: "The challenge",
    approachTitle: "How it's built",
    resultsTitle: "Results",
    lessonsTitle: "What I learned",
    galleryTitle: "Screenshots",
  },
  es: {
    nav: { about: "Sobre mí", work: "Proyectos", homelab: "Homelab", experience: "Experiencia", contact: "Contacto" },
    langSwitch: "English",
    langHref: "/",
    heroEyebrow: "Senior Cloud Architect y Site Reliability Engineer",
    heroTitle: "Sistemas confiables.\nHechos para durar.",
    heroLead:
      "Más de 13 años en tecnología. Diseño, opero y automatizo plataformas en AWS, Azure y GCP, y construyo mis propios productos de principio a fin.",
    heroCta: "Ver mi trabajo",
    heroCta2: "Contáctame",
    stats: [
      { value: "13+", label: "años en tecnología" },
      { value: "~200", label: "servidores migrados a AWS" },
      { value: "30%", label: "menos costo en AWS" },
      { value: "3", label: "certificaciones" },
    ],
    aboutEyebrow: "Sobre mí",
    aboutTitle: "De los cables de red a Kubernetes.",
    aboutBody: [
      "Empecé como ingeniero en telecomunicaciones, diseñando redes Wi‑Fi de campus y redes empresariales. Hoy soy Cloud Architect y SRE en Matillion: defino SLOs, escalo cargas en Kubernetes y lidero migraciones de observabilidad.",
      "Fuera del trabajo construyo productos: una plataforma de invitaciones, herramientas para notarios, consolas de monitoreo y un homelab donde pruebo todo primero.",
      "TODO: una frase personal (qué te mueve, qué buscas: empleo, clientes, colaboraciones).",
    ],
    skillsTitle: "Con qué trabajo",
    workEyebrow: "Proyectos",
    workTitle: "Lo que he construido.",
    workLead: "Algunos son de código abierto. Otros son productos privados, aquí como casos de estudio.",
    readCase: "Ver el caso de estudio",
    visit: "Visitar",
    privateCode: "Código privado",
    openSource: "Código abierto",
    homelabEyebrow: "Homelab",
    homelabTitle: "Mi pequeño centro de datos.",
    homelabLead: "Donde pruebo las ideas antes de llevarlas a producción.",
    homelabCta: "Conocer el homelab",
    githubEyebrow: "Código abierto",
    githubTitle: "En GitHub.",
    githubLead: "Repositorios públicos, al día directamente desde GitHub.",
    githubAll: "Ver perfil",
    githubEmpty: "Pronto habrá más repositorios públicos.",
    experienceEyebrow: "Experiencia",
    experienceTitle: "Dónde he trabajado.",
    certsTitle: "Certificaciones",
    educationTitle: "Educación",
    hobbiesEyebrow: "Fuera de la terminal",
    hobbiesTitle: "Cuando no estoy de guardia.",
    contactEyebrow: "Contacto",
    contactTitle: "Construyamos algo confiable.",
    contactLead: "Abierto a conversar sobre SRE, arquitectura en la nube e ingeniería de producto.",
    copy: "Copiar",
    copied: "Copiado",
    downloadCv: "Currículum (PDF)",
    footer: "Diseñado y construido por Enrique Nuila.",
    back: "Todos los proyectos",
    stackTitle: "Tecnologías",
    highlightsTitle: "Lo destacado",
    challengeTitle: "El reto",
    approachTitle: "Cómo está construido",
    resultsTitle: "Resultados",
    lessonsTitle: "Lo que aprendí",
    galleryTitle: "Capturas",
  },
} as const;

export const skills: { group: L; items: string[] }[] = [
  { group: { en: "Cloud", es: "Nube" }, items: ["AWS", "Azure", "GCP", "GKE", "FinOps"] },
  { group: { en: "Kubernetes", es: "Kubernetes" }, items: ["Kubernetes", "Helm", "Argo CD", "KEDA", "Rancher", "Harvester"] },
  { group: { en: "Infrastructure as Code", es: "Infraestructura como código" }, items: ["Terraform", "Ansible", "Policy as Code", "Vault"] },
  { group: { en: "Reliability", es: "Confiabilidad" }, items: ["SLI/SLO", "Error budgets", "Prometheus", "Grafana", "Loki", "OpenTelemetry", "Datadog"] },
  { group: { en: "Delivery", es: "Entrega" }, items: ["GitHub Actions", "Azure DevOps", "Jenkins", "GitOps", "Semgrep", "SonarQube"] },
  { group: { en: "Code", es: "Código" }, items: ["Python", "Go", "TypeScript", "Bash", "SQL"] },
  { group: { en: "Networking", es: "Redes" }, items: ["BGP", "SD‑WAN", "VPN", "DNS", "Firewalls", "Wi‑Fi"] },
];

export const experience: { role: L; company: string; period: L; summary: L }[] = [
  {
    role: { en: "Cloud Architect & Site Reliability Engineer", es: "Cloud Architect y Site Reliability Engineer" },
    company: "Matillion",
    period: { en: "Jul 2024 — Present", es: "Jul 2024 — Actual" },
    summary: {
      en: "Event-driven autoscaling with KEDA and HPA, SLIs/SLOs and blameless postmortems, ~30% AWS cost reduction, and migrations from Datadog to Alertmanager and from PagerDuty to Rootly.",
      es: "Autoescalado por eventos con KEDA y HPA, SLIs/SLOs y postmortems sin culpables, ~30 % menos costo en AWS y migraciones de Datadog a Alertmanager y de PagerDuty a Rootly.",
    },
  },
  {
    role: { en: "Cloud Architect & DevOps Engineer", es: "Cloud Architect y DevOps Engineer" },
    company: "Cuemby",
    period: { en: "Jul 2021 — Jul 2024", es: "Jul 2021 — Jul 2024" },
    summary: {
      en: "Led the migration of ~200 Windows servers to AWS across Europe, North America and Australia, and the infrastructure of Cuemby Cloud on Kubernetes, Rancher and Harvester over bare metal.",
      es: "Lideré la migración de ~200 servidores Windows a AWS en Europa, Norteamérica y Australia, y la infraestructura de Cuemby Cloud sobre Kubernetes, Rancher y Harvester en bare metal.",
    },
  },
  {
    role: { en: "IT Project Manager", es: "IT Project Manager" },
    company: "Telefónica",
    period: { en: "Feb 2020 — Jul 2021", es: "Feb 2020 — Jul 2021" },
    summary: {
      en: "Managed concurrent projects for national clients, bridging sales, vendors and technical teams, and supported presales.",
      es: "Gestioné proyectos simultáneos para clientes nacionales, coordinando ventas, proveedores y equipos técnicos, y apoyé la preventa.",
    },
  },
  {
    role: { en: "NOC Engineer / Network Administrator", es: "NOC Engineer / Administrador de redes" },
    company: "Focus Services",
    period: { en: "Jul 2018 — Feb 2020", es: "Jul 2018 — Feb 2020" },
    summary: {
      en: "Designed network infrastructure for new sites and PCI-compliant security policies and card-data flows.",
      es: "Diseñé la red de nuevas sedes y las políticas de seguridad y flujos de tarjetas para cumplir PCI.",
    },
  },
  {
    role: { en: "Telecommunication Specialist", es: "Especialista en telecomunicaciones" },
    company: "Avianca",
    period: { en: "Nov 2015 — Jul 2018", es: "Nov 2015 — Jul 2018" },
    summary: {
      en: "Disaster recovery plans, 24/7 monitoring with Nagios, and cut core-switch CPU from 95% to 20% by fixing the root cause.",
      es: "Planes de recuperación ante desastres, monitoreo 24/7 con Nagios, y bajé el CPU del switch core de 95 % a 20 % resolviendo la causa raíz.",
    },
  },
  {
    role: { en: "Senior Network Engineer", es: "Senior Network Engineer" },
    company: "JMTelcom",
    period: { en: "Jun 2013 — Nov 2015", es: "Jun 2013 — Nov 2015" },
    summary: {
      en: "Designed the Wi‑Fi of one of El Salvador's largest universities across three campuses, with directory authentication.",
      es: "Diseñé el Wi‑Fi de una de las universidades más grandes de El Salvador en tres campus, con autenticación por directorio.",
    },
  },
];

export const certifications: { name: string; issuer: string; url: string }[] = [
  { name: "AWS Certified Solutions Architect — Associate", issuer: "Amazon Web Services", url: "TODO: enlace de Credly o validación" },
  { name: "Microsoft Azure Administrator Associate", issuer: "Microsoft", url: "TODO: enlace de Microsoft Learn" },
  { name: "Project Management Professional (PMP)", issuer: "PMI", url: "TODO: enlace del registro de PMI" },
  { name: "CCNA Security", issuer: "Cisco", url: "" },
];

export const education: { title: L; school: string }[] = [
  { title: { en: "Telecommunication Engineering", es: "Ingeniería en Telecomunicaciones" }, school: "Universidad Don Bosco" },
];

export const hobbies: { icon: string; title: L; body: L }[] = [
  {
    icon: "server",
    title: { en: "Homelab", es: "Homelab" },
    body: { en: "Self-hosting, virtualization and breaking things on purpose.", es: "Autohospedaje, virtualización y romper cosas a propósito." },
  },
  {
    icon: "cube",
    title: { en: "3D printing", es: "Impresión 3D" },
    body: { en: "TODO: qué imprimes y con qué impresora.", es: "TODO: qué imprimes y con qué impresora." },
  },
  {
    icon: "spark",
    title: { en: "TODO: hobby", es: "TODO: pasatiempo" },
    body: { en: "TODO: una línea.", es: "TODO: una línea." },
  },
  {
    icon: "heart",
    title: { en: "TODO: hobby", es: "TODO: pasatiempo" },
    body: { en: "TODO: una línea.", es: "TODO: una línea." },
  },
];

export const isTodo = (s: string | null | undefined) => !s || s.startsWith("TODO:");
