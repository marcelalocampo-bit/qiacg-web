export interface BilingualText {
  es: string;
  en: string;
}

export interface Publication {
  slug: string;
  publishedAt: string;
  readingTime: BilingualText;
  category: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  normativeRefs: string[];
  pdfGuide?: {
    href: string;
    label: BilingualText;
  };
  linkedinPostUrl?: string;
  author: {
    name: string;
    role: BilingualText;
    linkedin: string;
  };
  paragraphs: {
    es: string[];
    en: string[];
  };
}

export const PUBLICACIONES: Publication[] = [
  {
    slug: "cinco-fallos-inspeccion-ccaa-invima",
    publishedAt: "2026-12-01",
    readingTime: {
      es: "4 min de lectura",
      en: "4 min read",
    },
    category: {
      es: "Regulación Sanitaria · INVIMA",
      en: "Regulatory Affairs · INVIMA",
    },
    title: {
      es: "Cinco fallos estructurales en una inspección CCAA del INVIMA",
      en: "Five structural failures in an INVIMA CCAA inspection",
    },
    summary: {
      es: "Análisis técnico de las cinco brechas operativas que con mayor frecuencia originan requerimientos en visitas de certificación y recertificación CCAA bajo la Resolución 4002 de 2007 y la Resolución 4816 de 2008.",
      en: "Technical review of the five operational gaps that most frequently trigger official observations during INVIMA CCAA certification and recertification inspections under Resolution 4002 of 2007 and Resolution 4816 of 2008.",
    },
    normativeRefs: ["Resolución 4002 de 2007", "Resolución 4816 de 2008"],
    pdfGuide: {
      href: "/docs/carrusel-visita-ccaa-invima.pdf",
      label: {
        es: "Descargar guía visual en PDF (6 láminas)",
        en: "Download visual PDF guide (6 slides)",
      },
    },
    linkedinPostUrl:
      "https://www.linkedin.com/feed/update/urn:li:ugcPost:7533651917487505409?actorCompanyId=113242099",
    author: {
      name: "Sady Marcela López Ocampo",
      role: {
        es: "Fundadora y CEO · QiA Consulting Group",
        en: "Founder & CEO · QiA Consulting Group",
      },
      linkedin: "https://www.linkedin.com/in/sady-marcela-lopez-ocampo-609bb5181/",
    },
    paragraphs: {
      es: [
        "Una inspección de Certificación o Recertificación de Capacidad de Almacenamiento y Acondicionamiento (CCAA) ante el INVIMA, regulada por la Resolución 4002 de 2007, transcurre en pocas horas, pero examina en silencio un año entero de disciplina operativa. Frente a la comisión inspectora solo tienen validez los registros fechados y trazables, nunca las promesas de corrección posterior. En el acompañamiento a importadores de dispositivos médicos y equipos biomédicos, el principal bottleneck rara vez proviene de desconocer la norma escrita; nace de administrar el compliance de manera reactiva pocas semanas antes de la visita oficial.",
        "El primer fallo estructural aparece en las autoinspecciones internas. Muchas organizaciones diligencian listas de verificación por mero trámite documental, sin profundidad técnica ni seguimiento real. Cuando surge una desviación en recepción, almacenamiento o gestión documental, el hallazgo se cierra en el papel sin investigar el root cause ni estructurar un plan CAPA verificable. Sin un owner definido, sin deadline realista y sin comprobación posterior de eficacia, la misma no conformidad reaparece delante del inspector y expone que el sistema de gestión opera solo en apariencia.",
        "El segundo fallo se concentra en una tecnovigilancia intermitente, en contravención directa de la Resolución 4816 de 2008. Consultar alertas sanitarias únicamente cuando un distribuidor reporta una novedad deja vacíos cronológicos imposibles de justificar en auditoría. Una operación importadora sólida ejecuta monitoreo mensual documentado sobre fuentes oficiales de INVIMA y FDA, conserva actas de monitoreo en cero firmadas con fecha exacta cuando no existen alertas aplicables y controla con rigor los tiempos de notificación FOREIA: setenta y dos horas para eventos adversos serios y consolidado trimestral para eventos no serios.",
        "El tercer fallo recurrente se observa en el simulacro anual de retiro de producto del mercado. Con frecuencia se presenta un acta genérica que declara el ejercicio exitoso, pero carece de conciliación numérica verificable. Un recall creíble exige demostrar en seis fases encadenadas la trazabilidad exacta de lotes y series, reconciliando las unidades físicas en bodega frente a las distribuidas en IPS y clientes finales, con evidencia de notificaciones, tiempos de respuesta medidos en horas y criterios claros de recepción, segregación y disposición final.",
        "El cuarto y el quinto fallo suelen avanzar de forma silenciosa durante todo el periodo operativo. Por un lado, los programas de capacitación se reducen a planillas de asistencia que no acreditan competencia real del personal en su rol específico ni eficacia de lo aprendido. Por otro, las vigencias de registros sanitarios, certificados CCAA, calibraciones metrológicas y documentación de fabricantes se controlan en hojas de cálculo dispersas, lo que transforma renovaciones previsibles en bloqueos de aduana, detenciones de inventario y hallazgos críticos durante la inspección.",
        "Superar una visita del INVIMA con solvencia no depende del tamaño de la bodega ni de jornadas intensivas de último minuto. Depende de construir audit readiness mensual, donde cada autoinspección, cada acta de tecnovigilancia, cada evaluación formativa y cada simulacro surja del flujo normal del negocio con soporte verificable. Si su organización prepara una certificación inicial o una recertificación CCAA, revisar estas cinco brechas con antelación permite corregir desviaciones a tiempo y sostener la operación sanitaria con criterio técnico.",
      ],
      en: [
        "An INVIMA inspection for Storage and Conditioning Capacity (CCAA) certification or recertification, governed by Resolution 4002 of 2007, lasts only a few hours yet silently examines an entire year of operational discipline. Before the inspection team, only dated and traceable records carry weight, never verbal commitments of future improvement. Across medical device and biomedical equipment importers, the primary bottleneck rarely stems from ignoring the written regulation; it arises from managing compliance reactively a few weeks ahead of the official visit.",
        "The first structural failure appears in internal self-inspections. Many organizations fill out checklists as a routine paperwork exercise, without technical depth or disciplined follow-through. When a deviation emerges in reception, warehousing, or document control, the finding is closed on paper without investigating the root cause or building a verifiable CAPA plan. Without a named owner, a realistic deadline, and documented effectiveness verification, the exact same nonconformity surfaces in front of the inspector and exposes a system that exists only on paper.",
        "The second failure centers on intermittent technovigilance, directly contradicting Resolution 4816 of 2008. Checking safety alerts only after a distributor flags an issue leaves chronological gaps that cannot be defended during an audit. A disciplined importing operation runs documented monthly monitoring across official INVIMA and FDA sources, retains signed zero-alert records dated accurately whenever no applicable notices exist, and strictly enforces FOREIA reporting timelines: seventy-two hours for serious adverse events and quarterly consolidated reports for non-serious events.",
        "The third recurring failure involves the annual mock product recall. Companies routinely file a generic certificate declaring the drill successful while lacking verifiable numerical reconciliation. A credible recall exercise must prove end-to-end lot and serial traceability across six structured stages, reconciling physical warehouse stock against units delivered to healthcare providers and end clients, complete with notification evidence, response times measured in hours, and clear rules for retrieval, segregation, and final disposition.",
        "The fourth and fifth failures tend to accumulate quietly throughout the operating year. On one hand, staff training programs are reduced to attendance sheets that fail to verify actual role competence or knowledge retention. On the other, expiration dates for sanitary registrations, CCAA certificates, metrology calibrations, and manufacturer files are tracked in scattered spreadsheets, turning predictable renewals into customs holds, frozen inventory, and critical inspection findings.",
        "Passing an INVIMA inspection cleanly does not depend on warehouse size or last-minute overtime. It depends on building monthly audit readiness, where every self-inspection, technovigilance log, competence assessment, and recall drill emerges naturally from daily operations with verifiable backing. If your organization is preparing for initial CCAA certification or recertification, auditing these five gaps early allows your team to close deviations on schedule and sustain sanitary operations with technical rigor.",
      ],
    },
  },
];

export function getPublicationBySlug(slug: string): Publication | undefined {
  return PUBLICACIONES.find((item) => item.slug === slug);
}

export function formatPublicationDate(isoDate: string, lang: "es" | "en"): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, (month || 1) - 1, day || 1));
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
