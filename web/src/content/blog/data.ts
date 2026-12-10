import type { TranslationStatus } from "../types";
import { NOINDEX_ALL } from "@/lib/constants";

export type BlogCategory = "proveedores" | "agentes" | "implementacion" | "industria";

export interface BlogCopy {
  slug: string;
  title: string;
  seoTitle: string;
  breadcrumbTitle: string;
  excerpt: string;
  lead: string;
  /**
   * Fecha editorial confirmada, ISO (`YYYY-MM-DD` o datetime con offset).
   * `null` o `"PENDIENTE"`: el JSON-LD no emite `datePublished`.
   */
  datePublished: string | null;
  /**
   * Misma regla que `datePublished`. Si está pendiente, el JSON-LD no emite
   * `dateModified` y el sitemap omite `lastModified` de esa URL.
   */
  dateModified: string | null;
}

export interface BlogItem extends BlogCopy {
  category: BlogCategory;
  authors: ("juanma" | "eduardo")[];
  readingMinutes: number;
  translationStatus: TranslationStatus;
  /** Se habilita solo cuando la nota ya está publicada en el sitio principal. */
  isPublished?: boolean;
  /**
   * Valor ya cargado, PENDIENTE de confirmar. No cambiarlo por otra fecha.
   * No se emite: sitemap y JSON-LD leen `datePublished` / `dateModified`
   * de cada idioma. El inglés no tenía estos campos; heredaba los del español.
   */
  publishedAt?: string;
  /** Valor ya cargado, PENDIENTE de confirmar. Misma regla que `publishedAt`. */
  modifiedAt?: string;
  /** Traducción en inglés con slug propio. Ausente = la nota sigue solo en español. */
  en?: BlogCopy;
}

// La publicación se habilita por entorno; la fecha editorial no depende del build.
export const BLOG_PUBLIC = process.env.NEXT_PUBLIC_BLOG_PUBLIC === "true";
export const BLOG_PREVIEW = process.env.NODE_ENV === "development" || BLOG_PUBLIC;
// Valor histórico ya cargado (2026-10-27). No se emite y no se reemplaza.
// La fecha que se publica es datePublished / dateModified de cada idioma.
const BLOG_PUBLICATION_DATE = "2026-10-27";
function publicationFor() {
  return { isPublished: true, publishedAt: BLOG_PUBLICATION_DATE, modifiedAt: BLOG_PUBLICATION_DATE };
}

export const blogPosts: BlogItem[] = [
  {
    slug: "como-elegir-consultora-inteligencia-artificial",
    title: "Cómo elegir una consultora de IA para tu empresa: criterios, preguntas y señales de alerta",
    seoTitle: "Cómo elegir una consultora de inteligencia artificial",
    breadcrumbTitle: "Cómo elegir una consultora de IA",
    excerpt: "Criterios, preguntas para hacer antes de firmar y señales de alerta para elegir una consultora de IA. Sin rankings ni promesas: cómo evaluar con evidencia.",
    lead: "Elegir una consultora de IA es verificar cuatro cosas: casos en producción, no demos; un método para pasar del diagnóstico a la implementación; claridad sobre quién es dueño del código y de los datos; y cómo se mide el resultado. Si una consultora no puede mostrarte las cuatro con evidencia, seguí buscando.",
    category: "proveedores", authors: ["juanma"], readingMinutes: 11, translationStatus: "live",
    // publishedAt 2026-10-27 (BLOG_PUBLICATION_DATE) y modifiedAt 2026-10-31:
    // Valor histórico. No se emite: la fecha publicada es datePublished/dateModified.
    ...publicationFor(), modifiedAt: "2026-10-31",
    // Confirmada. dateModified = datePublished.
    datePublished: "2026-10-31",
    dateModified: "2026-10-31",
    en: {
      slug: "how-to-choose-ai-consulting-firm",
      title: "How to Choose an AI Consulting Firm: 7 Criteria and the Questions to Ask Before You Sign",
      seoTitle: "How to Choose an AI Consulting Firm: 7 Criteria",
      breadcrumbTitle: "How to choose an AI consulting firm",
      excerpt: "Seven criteria and the questions to ask before you sign with an AI consultancy: production cases, method, team, ownership of code and data, and metrics.",
      lead: "Choosing an AI consulting firm comes down to checking four things: cases in production, not demos; a method that goes from assessment to implementation; clear ownership of the code and the data; and how the result is measured. If a firm can't show you all four with evidence, keep looking.",
      // Confirmada. dateModified = datePublished.
      datePublished: "2026-11-05",
      dateModified: "2026-11-05",
    },
  },
  {
    slug: "agente-de-ia-vs-chatbot",
    title: "Agente de IA vs chatbot: diferencias reales y cómo decidir qué necesita tu empresa",
    seoTitle: "Agente de IA vs chatbot: diferencias y cómo decidir",
    breadcrumbTitle: "Agente de IA vs chatbot",
    excerpt: "Un chatbot responde; un agente de IA resuelve un paso del proceso. Cinco criterios para decidir qué necesita tu empresa y cuándo alcanza con un chatbot.",
    lead: "Un chatbot responde preguntas; un agente de IA resuelve un paso del proceso: consulta una fuente de verdad y ejecuta una acción, como agendar o cargar un pedido. Si solo necesitás informar, alcanza con un chatbot. Si alguien de tu equipo hace de puente entre un canal y un sistema, necesitás un agente.",
    category: "agentes", authors: ["juanma", "eduardo"], readingMinutes: 10, translationStatus: "live",
    // publishedAt 2026-10-27 (BLOG_PUBLICATION_DATE) y modifiedAt 2026-10-31:
    // Valor histórico. No se emite: la fecha publicada es datePublished/dateModified.
    ...publicationFor(), modifiedAt: "2026-10-31",
    // Confirmada. dateModified = datePublished.
    datePublished: "2026-10-31",
    dateModified: "2026-10-31",
    en: {
      slug: "ai-agent-vs-chatbot",
      title: "AI agent vs chatbot: the real differences and how to decide what your company needs",
      seoTitle: "AI Agent vs Chatbot: 5 Criteria to Decide",
      breadcrumbTitle: "AI agent vs chatbot",
      excerpt: "Chatbot or AI agent? Compare channel, source of truth, allowed actions, human escalation and measurement, and know when an agent isn't worth it.",
      lead: "A chatbot answers questions; an AI agent completes a step in your process: it checks a source of truth and executes an action, such as booking an appointment or entering an order. If you only need to inform, a chatbot is enough. If someone acts as a bridge between a channel and a system, you need an agent.",
      // Confirmada. dateModified = datePublished.
      datePublished: "2026-11-05",
      dateModified: "2026-11-05",
    },
  },
  {
    slug: "como-elegir-chatbot-whatsapp-ia",
    title: "Cómo elegir un chatbot de WhatsApp con IA: 8 criterios antes de contratar",
    seoTitle: "Cómo elegir un chatbot de WhatsApp con IA",
    breadcrumbTitle: "Cómo elegir un chatbot de WhatsApp con IA",
    excerpt: "API oficial, dueño del número, derivación a una persona, integraciones, datos y costos: 8 criterios para elegir un chatbot de WhatsApp con IA.",
    lead: "Para elegir un chatbot de WhatsApp con IA, verificá primero que use la API oficial de WhatsApp Business y que el número y las conversaciones queden a nombre de tu empresa. Después mirá de dónde saca las respuestas, cuándo deriva a una persona, con qué sistemas se integra y cómo se mide. El precio viene al final.",
    category: "agentes", authors: ["eduardo"], readingMinutes: 11, translationStatus: "live",
    // publishedAt 2026-10-27 (BLOG_PUBLICATION_DATE) y modifiedAt 2026-10-31:
    // Valor histórico. No se emite: la fecha publicada es datePublished/dateModified.
    ...publicationFor(), modifiedAt: "2026-10-31",
    // Confirmada. dateModified = datePublished.
    datePublished: "2026-10-31",
    dateModified: "2026-10-31",
    en: {
      slug: "how-to-choose-whatsapp-ai-provider",
      title: "How to Choose a WhatsApp AI Provider: 8 Criteria Before You Sign",
      seoTitle: "How to Choose a WhatsApp AI Provider: 8 Criteria",
      breadcrumbTitle: "How to choose a WhatsApp AI provider",
      excerpt: "Official API, who owns the number, source of truth, human handoff and Meta's rules on AI: eight criteria and the questions to ask any WhatsApp AI vendor.",
      lead: "To choose a WhatsApp AI provider, first check that it uses the official WhatsApp Business API and that the number and the conversations stay in your company's name. Then look at where the answers come from, when it hands off to a person, which systems it integrates with and how it's measured. Price comes last.",
      // Confirmada. dateModified = datePublished.
      datePublished: "2026-11-05",
      dateModified: "2026-11-05",
    },
  },
  {
    slug: "por-que-fallan-los-proyectos-de-ia",
    title: "Por qué fallan los proyectos de IA y qué frena a los pilotos antes de producción",
    seoTitle: "Por qué fallan los proyectos de IA y cómo evaluar el tuyo",
    breadcrumbTitle: "Por qué fallan los proyectos de IA",
    excerpt: "Por qué fallan los proyectos de IA: procesos, datos, equipo y métrica. Mitos, causas y cómo evaluar tu piloto antes de invertir.",
    lead: "Cuando un proyecto de IA se traba, la causa suele estar en la organización y no en el modelo. Un piloto no llega a producción cuando nadie definió el proceso, los datos no están listos, el equipo que tiene que usarlo no se preparó o no hay una métrica acordada. Todo eso se puede evaluar antes de invertir.",
    category: "implementacion", authors: ["juanma"], readingMinutes: 11, translationStatus: "live",
    ...publicationFor(),
    // Valor histórico. No se emite: la fecha publicada es datePublished/dateModified.
    // Pisan el 2026-10-27 de publicationFor().
    publishedAt: "2026-10-31T00:00:00-03:00",
    modifiedAt: "2026-10-31T00:00:00-03:00",
    // Confirmada. dateModified = datePublished.
    datePublished: "2026-11-12",
    dateModified: "2026-11-12",
    en: {
      slug: "why-ai-projects-fail",
      title: "Why AI projects fail and what stops pilots before production",
      seoTitle: "Why AI Projects Fail (and How to Assess Yours)",
      breadcrumbTitle: "Why AI projects fail and what stops pilots before production",
      excerpt: "When an AI project stalls, the cause is often in the organization, not the model. The five causes, what a maturity assessment checks and how to plan a pilot.",
      lead: "When an AI project stalls, the cause is often in the organization, not the model. A pilot doesn't reach production when nobody defined the process, the data isn't ready, the team that has to use it wasn't prepared or there's no agreed metric. All of that can be assessed before you invest.",
      // Confirmada. dateModified = datePublished.
      datePublished: "2026-11-12",
      dateModified: "2026-11-12",
    },
  },
  {
    slug: "no-code-vs-desarrollo-a-medida-ia",
    title: "No-code vs desarrollo a medida: cómo decidir el camino de tu proyecto de IA",
    seoTitle: "No-code vs desarrollo a medida en IA: cómo decidir",
    breadcrumbTitle: "No-code vs desarrollo a medida",
    excerpt: "No-code vs desarrollo a medida: criterios para elegir el camino de tu proyecto de IA según proceso, integraciones y mantenimiento.",
    lead: "Una plataforma no-code alcanza cuando el proceso es estándar y necesitás validar rápido. Un producto armado conviene cuando tu caso es el caso común que ese producto ya resuelve. El desarrollo a medida se justifica cuando el proceso es propio, hay que integrarse con tus sistemas o no podés quedar atado a un proveedor.",
    category: "proveedores", authors: ["eduardo"], readingMinutes: 11, translationStatus: "live",
    // publishedAt 2026-10-27 (BLOG_PUBLICATION_DATE) y modifiedAt 2026-10-31:
    // Valor histórico. No se emite: la fecha publicada es datePublished/dateModified.
    ...publicationFor(), modifiedAt: "2026-10-31",
    // Confirmada. dateModified = datePublished.
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    en: {
      slug: "no-code-vs-custom-ai-development",
      title: "No-Code vs Custom AI Development: How to Decide (and When You Don't Need to Build)",
      seoTitle: "No-Code vs Custom AI Development: How to Decide",
      breadcrumbTitle: "No-code vs custom AI development",
      excerpt: "No-code, packaged product or custom AI? Compare time to validate, process fit, integrations, data control, maintenance and total cost before you sign.",
      lead: "A no-code platform is enough when the process is standard and you need to validate quickly. A packaged product makes sense when your case is the common case that product already solves. Custom development is justified when the process is particular to your business, it has to integrate with your systems or you can't afford to be locked into one vendor.",
      // Confirmada. dateModified = datePublished.
      datePublished: "2026-11-25",
      dateModified: "2026-11-25",
    },
  },
  {
    slug: "inteligencia-artificial-en-prepagas",
    title: "Inteligencia artificial en prepagas: qué automatizar primero y cómo empezar",
    seoTitle: "IA en prepagas: qué automatizar primero",
    breadcrumbTitle: "Inteligencia artificial en prepagas",
    excerpt: "Qué procesos de una prepaga conviene automatizar primero, qué ya hizo el mercado argentino y qué exige la ley con los datos de salud.",
    lead: "En una prepaga conviene automatizar primero las consultas repetitivas del afiliado (estado de trámites, facturas, cartilla) y después reintegros y autorizaciones, con auditoría humana. Son procesos administrativos, de alto volumen y con antecedentes en el mercado argentino. Los actos clínicos no se automatizan, y los datos de salud tienen protección especial por ley.",
    category: "industria", authors: ["juanma", "eduardo"], readingMinutes: 13, translationStatus: "live",
    isPublished: true,
    // Confirmada. dateModified = datePublished.
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    en: {
      slug: "artificial-intelligence-in-prepaid-health-plans",
      title: "Artificial intelligence in prepaid health plans: what to automate first and how to start",
      seoTitle: "AI in Prepaid Health Plans: Where to Start",
      breadcrumbTitle: "AI in prepaid health plans",
      excerpt: "Which processes a prepaid health plan should automate first, what the Argentine market has already done, and what the law requires when health data is involved.",
      lead: "In a prepaid health plan (*prepaga*), automate first the repetitive member requests (request status, invoices, provider directory), then reimbursements and authorizations, with human review. These are administrative, high-volume processes with precedents in the Argentine market. Clinical acts are not automated, and health data has special protection under the law.",
      // Confirmada. dateModified = datePublished.
      datePublished: "2026-12-11",
      dateModified: "2026-12-11",
    },
  },
  {
    slug: "inteligencia-artificial-en-seguros",
    title: "Inteligencia artificial en seguros: dónde aplicarla primero en siniestros, productores y atención",
    seoTitle: "IA en seguros: siniestros, productores y atención",
    breadcrumbTitle: "Inteligencia artificial en seguros",
    excerpt: "Qué procesos de una aseguradora conviene automatizar primero, qué ya hizo el mercado argentino en siniestros y productores, y qué espera la SSN.",
    lead: "En una aseguradora conviene automatizar primero la autogestión del asegurado (póliza, cupones, estado del siniestro) y la denuncia guiada con fotos, y después el cotizador para productores y la preliquidación de daños simples, siempre con supervisión humana. Son procesos de alto volumen, con antecedentes en el mercado argentino y que no exigen reemplazar el core.",
    category: "industria", authors: ["juanma", "eduardo"], readingMinutes: 14, translationStatus: "live",
    isPublished: true,
    // Confirmada. dateModified = datePublished.
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    en: {
      slug: "artificial-intelligence-in-insurance",
      title: "Artificial intelligence in insurance: where to apply it first in claims, agents and customer service",
      seoTitle: "AI in Insurance: Claims, Agents and Service",
      breadcrumbTitle: "AI in insurance",
      excerpt: "Which insurer processes to automate first, what the Argentine market has already done in claims and agent service, and what the regulator expects.",
      lead: "At an insurer, automate first policyholder self-service (policy, payment slips, claim status) and guided claims filing with photos, then the quoting tool for insurance agents and preliminary settlement of simple damage, always with human supervision. These are high-volume processes with precedents in the Argentine market, and they don't require replacing the core system.",
      // Confirmada. dateModified = datePublished.
      datePublished: "2026-12-11",
      dateModified: "2026-12-11",
    },
  },
  {
    slug: "ia-para-concesionarias",
    title: "IA para concesionarias: qué automatizar primero en ventas, posventa y planes de ahorro",
    seoTitle: "IA para concesionarias: qué automatizar primero",
    breadcrumbTitle: "IA para concesionarias",
    excerpt: "Qué conviene automatizar primero en una concesionaria: leads, posventa, entregas y planes de ahorro, con casos argentinos y cómo integrarlo al CRM y al DMS.",
    lead: "La IA para concesionarias rinde más cuando se aplica primero a la atención y calificación de leads y al recontacto de posventa con turnos de taller, conectados al CRM y al DMS. Después vienen los avisos de estado de entrega y patentamiento y la explicación de la cuota del plan de ahorro. El límite no es la IA: es la integración con los sistemas que ya usás.",
    category: "industria", authors: ["juanma", "eduardo"], readingMinutes: 13, translationStatus: "live",
    isPublished: true,
    // Confirmada. dateModified = datePublished.
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    en: {
      slug: "ai-for-car-dealerships",
      title: "AI for car dealerships: what to automate first in sales, after-sales and savings plans",
      seoTitle: "AI for Car Dealerships: What to Automate First",
      breadcrumbTitle: "AI for car dealerships",
      excerpt: "What to automate first in a car dealership: leads, after-sales, deliveries and savings plans, with Argentine cases and how to connect it to your CRM and DMS.",
      lead: "AI for car dealerships pays off most when it's applied first to lead response and qualification and to after-sales follow-up with service appointments, connected to the CRM and the DMS. Next come delivery and registration status notices and explaining the auto savings plan installment. The real limit is integration with the systems you already use.",
      // Confirmada. dateModified = datePublished.
      datePublished: "2026-12-11",
      dateModified: "2026-12-11",
    },
  },
];

const CONFIRMED_ISO_DATE = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?)?$/;

/** Fecha lista para emitir. `null`, `"PENDIENTE"` o un texto que no es ISO no salen. */
export function confirmedEditorialDate(value: string | null | undefined): string | undefined {
  if (!value || value === "PENDIENTE" || !CONFIRMED_ISO_DATE.test(value)) return undefined;
  return value;
}

/** Fechas de la nota en el idioma del slug. `undefined` si el slug no es una nota. */
export function blogDatesForSlug(slug: string): { datePublished: string | null; dateModified: string | null } | undefined {
  const post = blogPosts.find((item) => item.slug === slug || item.en?.slug === slug);
  if (!post) return undefined;
  const copy = post.en && post.en.slug === slug ? post.en : post;
  return { datePublished: copy.datePublished, dateModified: copy.dateModified };
}

export const publishedBlogPosts = blogPosts.filter((post) => post.isPublished);
export const visibleBlogPosts = !BLOG_PREVIEW ? [] : (process.env.NODE_ENV === "development" || NOINDEX_ALL ? blogPosts : publishedBlogPosts);
export const blogCategoryLabels: Record<BlogCategory, string> = {
  proveedores: "Evaluar proveedores",
  agentes: "Agentes y asistentes",
  implementacion: "Implementación",
  industria: "IA por industria",
};
const blogCategoryLabelsEn: Record<BlogCategory, string> = {
  proveedores: "Evaluating vendors",
  agentes: "AI agents and assistants",
  implementacion: "Implementation",
  industria: "AI by industry",
};
export function blogCategoryLabel(locale: string, category: BlogCategory) {
  return locale === "en" ? blogCategoryLabelsEn[category] : blogCategoryLabels[category];
}
export const blogCategoryTrackingValue: Record<BlogCategory, string> = {
  proveedores: "evaluar-proveedores",
  agentes: "agentes-asistentes",
  implementacion: "implementacion",
  industria: "ia-por-industria",
};

export const blogAuthors = {
  juanma: {
    name: "Juan Manuel Ortiz de Zárate",
    shortName: "Juanma",
    jobTitle: "co-fundador y CTO de Data Voices",
    credentials: "Magíster y PhD en Ciencias de la Computación (UBA)",
    en: { jobTitle: "co-founder and CTO of Data Voices", credentials: "Master's and PhD in Computer Science (UBA)" },
  },
  eduardo: {
    name: "Eduardo Pan",
    shortName: "Eduardo Pan",
    jobTitle: "co-fundador y Senior Software Developer de Data Voices",
    credentials: "",
    en: { jobTitle: "co-founder and Senior Software Developer of Data Voices", credentials: "" },
  },
};

export type BlogAuthorId = keyof typeof blogAuthors;

export function blogAuthor(id: BlogAuthorId, locale: string) {
  const author = blogAuthors[id];
  if (locale !== "en") return author;
  return { ...author, jobTitle: author.en.jobTitle, credentials: author.en.credentials };
}

export function blogCopy(post: BlogItem, locale: string): BlogCopy {
  if (locale === "en" && post.en) return post.en;
  return post;
}

export function blogPostForSlug(slug: string, locale: string) {
  if (locale === "en") {
    return visibleBlogPosts.find((post) => post.en?.slug === slug)
      ?? visibleBlogPosts.find((post) => post.slug === slug && !post.en);
  }
  return visibleBlogPosts.find((post) => post.slug === slug);
}

/** Slug de la nota en el otro idioma. Sin traducción en inglés, el slug español se mantiene. */
export function blogSlugForLocale(slug: string, locale: "es" | "en") {
  const post = blogPosts.find((item) => item.slug === slug || item.en?.slug === slug);
  if (!post) return undefined;
  if (locale === "es") return post.slug;
  return post.en?.slug ?? post.slug;
}
