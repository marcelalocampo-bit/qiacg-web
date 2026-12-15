export interface BilingualText {
  es: string;
  en: string;
}

export interface PublicationSection {
  heading?: string;
  subheading?: string;
  paragraphs: string[];
}

export interface Publication {
  slug: string;
  publishedAt: string;
  readingTime: BilingualText;
  category: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  normativeRefs: string[];
  coverImage?: {
    src: string;
    alt: BilingualText;
  };
  diagramImage?: {
    src: string;
    downloadFilename?: string;
    alt: BilingualText;
    title: BilingualText;
    description: BilingualText;
    downloadLabel: BilingualText;
  };
  pdfGuide?: {
    href: string;
    downloadFilename?: string;
    title?: BilingualText;
    description?: BilingualText;
    label: BilingualText;
  };
  linkedinPostUrl?: string;
  author: {
    name: string;
    role: BilingualText;
    linkedin: string;
  };
  sections?: {
    es: PublicationSection[];
    en: PublicationSection[];
  };
  paragraphs: {
    es: string[];
    en: string[];
  };
  cta?: {
    heading: BilingualText;
    body: BilingualText;
  };
}

export const PUBLICACIONES: Publication[] = [
  {
    slug: "trazabilidad-invima-arquitectura-hibrida-ia-ccaa",
    publishedAt: "2026-12-15",
    readingTime: {
      es: "4 min de lectura",
      en: "4 min read",
    },
    category: {
      es: "Automatización de Procesos · Regulación INVIMA",
      en: "Process Automation · INVIMA Regulation",
    },
    title: {
      es: "Trazabilidad INVIMA con IA: arquitectura híbrida de cuatro capas para auditorías CCAA",
      en: "INVIMA Traceability with AI: Four-Layer Hybrid Architecture for CCAA Audits",
    },
    summary: {
      es: "Arquitectura híbrida de 4 capas con OCR tipado, código determinista, HITL y Audit Trail para cumplir Decreto 4725 y Res. 4002 en auditorías CCAA.",
      en: "Four-layer hybrid AI architecture with typed OCR, deterministic rules, HITL gates, and OpenTelemetry audit trails for INVIMA CCAA traceability.",
    },
    normativeRefs: [
      "Decreto 4725 de 2005 (Art. 63)",
      "Resolución 4002 de 2007 (Numeral 7)",
      "ISO/IEC 42001",
    ],
    coverImage: {
      src: "/publicaciones/trazabilidad-invima-arquitectura-hibrida-ia-ccaa.jpg",
      alt: {
        es: "Entorno regulatorio de dispositivos médicos e ingeniería de procesos para trazabilidad CCAA ante el INVIMA",
        en: "Medical device regulatory environment and process engineering for INVIMA CCAA traceability",
      },
    },
    diagramImage: {
      src: "/publicaciones/diagrama-arquitectura-hibrida-trazabilidad-invima.png",
      downloadFilename: "diagrama-arquitectura-hibrida-trazabilidad-invima-qia.png",
      alt: {
        es: "Diagrama de arquitectura híbrida de cuatro capas para trazabilidad INVIMA en bodegas CCAA: OCR con Pydantic, motor determinista, compuerta Human-in-the-Loop y OpenTelemetry con Evals",
        en: "Four-layer hybrid architecture diagram for INVIMA traceability in CCAA warehouses: OCR with Pydantic, deterministic validation engine, Human-in-the-Loop gate, and OpenTelemetry with Evals",
      },
      title: {
        es: "Arquitectura híbrida de cuatro capas para trazabilidad CCAA",
        en: "Four-layer hybrid architecture for CCAA traceability",
      },
      description: {
        es: "Consulte o descargue el diagrama técnico de una sola lámina con las cuatro capas del flujo regulado: OCR tipado, motor determinista, compuerta Human-in-the-Loop y trazabilidad OpenTelemetry.",
        en: "Review or download the single-view technical diagram covering the four regulated pipeline layers: typed OCR, deterministic validation, Human-in-the-Loop gate, and OpenTelemetry audit trail.",
      },
      downloadLabel: {
        es: "Descargar diagrama (PNG)",
        en: "Download diagram (PNG)",
      },
    },
    author: {
      name: "Sady Marcela López Ocampo",
      role: {
        es: "Fundadora y CEO · QiA Consulting Group",
        en: "Founder & CEO · QiA Consulting Group",
      },
      linkedin: "https://www.linkedin.com/in/sady-marcela-lopez-ocampo-609bb5181/",
    },
    sections: {
      es: [
        {
          paragraphs: [
            "Tener veinte carpetas en Drive llenas de archivos PDF no equivale a tener trazabilidad sanitaria. En importadores y comercializadores de dispositivos médicos en Colombia, el Artículo 63 del Decreto 4725 de 2005 exige documentar como mínimo el nombre comercial del producto, el modelo, la serie o el número de lote, la fecha de adquisición, la fecha de envío o suministro y la identificación del primer cliente. A su vez, el numeral 7 de la Resolución 4002 de 2007 autoriza llevar la documentación en sistemas automatizados únicamente cuando solo personas autorizadas ingresan o modifican datos, existe registro de modificaciones y supresiones, y el acceso permanece restringido mediante código u otro medio de seguridad.",
          ],
        },
        {
          heading: "Por qué fallan las reglas rígidas y los chats de IA aislados",
          paragraphs: [
            "En la operación cotidiana de una bodega certificada en CCAA, la trazabilidad se construye a partir de soportes heterogéneos: packing lists, registros VUCE, declaraciones DIAN, certificados de análisis, actas de inspección de recepción y facturas de venta con serial. Una automatización basada en plantillas fijas se rompe en cuanto un proveedor cambia el diseño de su factura. En el extremo opuesto, subir archivos a un chat de IA generativa para que revise un expediente introduce riesgo probabilístico: un modelo libre puede omitir un folio crítico o confundir dígitos de un lote sin levantar alertas.",
          ],
        },
        {
          heading: "Las cuatro capas de una arquitectura híbrida regulada",
          subheading: "Capa 1: Ingesta documental con OCR y Structured Outputs",
          paragraphs: [
            "La inteligencia artificial aporta valor real donde existe variabilidad visual, no donde se toman decisiones normativas binarias. En la primera capa, un motor de OCR combinado con Structured Outputs lee PDFs escaneados y extrae cada dato obligatorio en un esquema JSON estrictamente tipado mediante Pydantic. Fechas, lotes, seriales, cantidades y referencias quedan estructurados desde la entrada sin depender de la maquetación del proveedor.",
          ],
        },
        {
          subheading: "Capa 2: Motor determinista para cruce binario de datos",
          paragraphs: [
            "Una vez tipados los campos, la validación abandona el terreno probabilístico y pasa a código determinista. Reglas explícitas verifican que el lote y la cantidad declarados en importación coincidan con el acta de inspección y con los seriales facturados al primer cliente. Si aparece una discrepancia o falta un soporte exigido por el Artículo 63, el pipeline detiene el avance de forma determinista y sin alucinaciones.",
          ],
        },
        {
          subheading: "Capa 3: Compuertas Human-in-the-Loop con checkpointing",
          paragraphs: [
            "La Resolución 4002 de 2007 mantiene al Director Técnico como responsable sanitario de la trazabilidad y la liberación ante el INVIMA. Por eso el flujo automatizado nunca sustituye su criterio legal. El pipeline coteja folios y se suspende mediante checkpointing en una compuerta Human-in-the-Loop, esperando a que el Director Técnico revise las alertas, verifique las evidencias y apruebe expresamente el paso de cuarentena a producto liberado.",
          ],
        },
        {
          subheading: "Capa 4: Observabilidad OpenTelemetry y Evals como Audit Trail",
          paragraphs: [
            "Para cumplir el numeral 7 de la Resolución 4002 de 2007 y alinear el flujo con ISO/IEC 42001, cada ejecución se instrumenta con trazas de OpenTelemetry que registran trace_id, usuario autorizado, versión exacta de las reglas aplicadas y marca de tiempo de cada cambio. Complementar esa telemetría con Evals sobre golden datasets evita regresiones silenciosas y convierte la observabilidad técnica en un audit trail listo para inspección.",
            "En QiA Consulting Group integramos rigor normativo INVIMA e ISO 13485 con pipelines híbridos, tipados y auditables para transformar la trazabilidad en control operativo verificable. Agende un diagnóstico técnico para su operación en https://qiacg.net/contacto",
          ],
        },
      ],
      en: [
        {
          paragraphs: [
            "Keeping twenty cloud folders filled with PDF files does not constitute regulatory traceability. For medical device importers and distributors operating in Colombia, Article 63 of Decree 4725 of 2005 requires documenting at minimum the commercial product name, model, serial or lot number, acquisition date, shipment or supply date, and identification of the first customer. In parallel, Section 7 of Resolution 4002 of 2007 allows organizations to maintain computerized records only when data entry and modification are restricted to authorized personnel, every change or deletion is logged, and system access is protected through credentials or equivalent security controls.",
          ],
        },
        {
          heading: "Why rigid scripts and standalone AI chats fail inspections",
          paragraphs: [
            "Daily CCAA warehouse operations depend on heterogeneous records coming from multiple external parties: supplier packing lists, VUCE import permits, DIAN customs declarations, quality certificates, receiving inspection records, and sales invoices carrying serial numbers. Hardcoded template rules break the moment a supplier alters a document layout. At the opposite extreme, uploading folders into a general-purpose AI chat introduces probabilistic failure: an unconstrained language model can overlook a missing folio or misread a serial digit without triggering a hard stop.",
          ],
        },
        {
          heading: "Four layers of a regulated hybrid AI architecture",
          subheading: "Layer 1: Document ingestion with OCR and Structured Outputs",
          paragraphs: [
            "Artificial intelligence delivers measurable reliability when handling layout variability rather than executing binary compliance checks. In the first layer, OCR paired with Structured Outputs parses scanned PDFs and maps mandatory fields into a strictly typed Pydantic JSON schema. Product references, lots, serial numbers, quantities, and dates become structured records immediately regardless of vendor formatting.",
          ],
        },
        {
          subheading: "Layer 2: Deterministic validation engine for binary cross-checks",
          paragraphs: [
            "Once extracted data passes schema validation, verification moves completely out of probabilistic models into deterministic code. Explicit programmatic rules cross-check imported lots and quantities against receiving inspection records and outgoing customer invoices. Whenever a serial mismatch or missing Article 63 attribute occurs, the pipeline halts execution predictably without hallucinations.",
          ],
        },
        {
          subheading: "Layer 3: Human-in-the-Loop gates with stateful checkpointing",
          paragraphs: [
            "Under Resolution 4002 of 2007, the Technical Director remains legally accountable before INVIMA for product traceability and batch release. Automation therefore supports rather than replaces technical authority. After automated cross-checks complete, the workflow pauses through persistent checkpointing at a Human-in-the-Loop gate until the Technical Director reviews flagged exceptions and formally authorizes the status transition from quarantine to released inventory.",
          ],
        },
        {
          subheading: "Layer 4: OpenTelemetry observability and Evals as an Audit Trail",
          paragraphs: [
            "To satisfy Section 7 of Resolution 4002 of 2007 and align AI governance with ISO/IEC 42001, every pipeline execution emits OpenTelemetry traces capturing trace_id, authorized actor identity, rule version, and exact timestamps for modifications. Pairing that telemetry with automated Evals over curated golden datasets prevents silent accuracy regressions and turns engineering observability into an inspection-ready audit trail.",
            "At QiA Consulting Group, we combine INVIMA and ISO 13485 regulatory judgment with typed, auditable hybrid pipelines to turn traceability into continuous audit readiness. Schedule a technical diagnostic session for your operation at https://qiacg.net/contacto",
          ],
        },
      ],
    },
    paragraphs: {
      es: [
        "Tener veinte carpetas en Drive llenas de archivos PDF no equivale a tener trazabilidad sanitaria. En importadores y comercializadores de dispositivos médicos en Colombia, el Artículo 63 del Decreto 4725 de 2005 exige documentar como mínimo el nombre comercial del producto, el modelo, la serie o el número de lote, la fecha de adquisición, la fecha de envío o suministro y la identificación del primer cliente. A su vez, el numeral 7 de la Resolución 4002 de 2007 autoriza llevar la documentación en sistemas automatizados únicamente cuando solo personas autorizadas ingresan o modifican datos, existe registro de modificaciones y supresiones, y el acceso permanece restringido mediante código u otro medio de seguridad.",
        "En la operación cotidiana de una bodega certificada en CCAA, la trazabilidad se construye a partir de soportes heterogéneos: packing lists, registros VUCE, declaraciones DIAN, certificados de análisis, actas de inspección de recepción y facturas de venta con serial. Una automatización basada en plantillas fijas se rompe en cuanto un proveedor cambia el diseño de su factura. En el extremo opuesto, subir archivos a un chat de IA generativa para que revise un expediente introduce riesgo probabilístico: un modelo libre puede omitir un folio crítico o confundir dígitos de un lote sin levantar alertas.",
        "La inteligencia artificial aporta valor real donde existe variabilidad visual, no donde se toman decisiones normativas binarias. En la primera capa, un motor de OCR combinado con Structured Outputs lee PDFs escaneados y extrae cada dato obligatorio en un esquema JSON estrictamente tipado mediante Pydantic. Fechas, lotes, seriales, cantidades y referencias quedan estructurados desde la entrada sin depender de la maquetación del proveedor.",
        "Una vez tipados los campos, la validación abandona el terreno probabilístico y pasa a código determinista. Reglas explícitas verifican que el lote y la cantidad declarados en importación coincidan con el acta de inspección y con los seriales facturados al primer cliente. Si aparece una discrepancia o falta un soporte exigido por el Artículo 63, el pipeline detiene el avance de forma determinista y sin alucinaciones.",
        "La Resolución 4002 de 2007 mantiene al Director Técnico como responsable sanitario de la trazabilidad y la liberación ante el INVIMA. Por eso el flujo automatizado nunca sustituye su criterio legal. El pipeline coteja folios y se suspende mediante checkpointing en una compuerta Human-in-the-Loop, esperando a que el Director Técnico revise las alertas, verifique las evidencias y apruebe expresamente el paso de cuarentena a producto liberado.",
        "Para cumplir el numeral 7 de la Resolución 4002 de 2007 y alinear el flujo con ISO/IEC 42001, cada ejecución se instrumenta con trazas de OpenTelemetry que registran trace_id, usuario autorizado, versión exacta de las reglas aplicadas y marca de tiempo de cada cambio. Complementar esa telemetría con Evals sobre golden datasets evita regresiones silenciosas y convierte la observabilidad técnica en un audit trail listo para inspección.",
        "En QiA Consulting Group integramos rigor normativo INVIMA e ISO 13485 con pipelines híbridos, tipados y auditables para transformar la trazabilidad en control operativo verificable. Agende un diagnóstico técnico para su operación en https://qiacg.net/contacto",
      ],
      en: [
        "Keeping twenty cloud folders filled with PDF files does not constitute regulatory traceability. For medical device importers and distributors operating in Colombia, Article 63 of Decree 4725 of 2005 requires documenting at minimum the commercial product name, model, serial or lot number, acquisition date, shipment or supply date, and identification of the first customer. In parallel, Section 7 of Resolution 4002 of 2007 allows organizations to maintain computerized records only when data entry and modification are restricted to authorized personnel, every change or deletion is logged, and system access is protected through credentials or equivalent security controls.",
        "Daily CCAA warehouse operations depend on heterogeneous records coming from multiple external parties: supplier packing lists, VUCE import permits, DIAN customs declarations, quality certificates, receiving inspection records, and sales invoices carrying serial numbers. Hardcoded template rules break the moment a supplier alters a document layout. At the opposite extreme, uploading folders into a general-purpose AI chat introduces probabilistic failure: an unconstrained language model can overlook a missing folio or misread a serial digit without triggering a hard stop.",
        "Artificial intelligence delivers measurable reliability when handling layout variability rather than executing binary compliance checks. In the first layer, OCR paired with Structured Outputs parses scanned PDFs and maps mandatory fields into a strictly typed Pydantic JSON schema. Product references, lots, serial numbers, quantities, and dates become structured records immediately regardless of vendor formatting.",
        "Once extracted data passes schema validation, verification moves completely out of probabilistic models into deterministic code. Explicit programmatic rules cross-check imported lots and quantities against receiving inspection records and outgoing customer invoices. Whenever a serial mismatch or missing Article 63 attribute occurs, the pipeline halts execution predictably without hallucinations.",
        "Under Resolution 4002 of 2007, the Technical Director remains legally accountable before INVIMA for product traceability and batch release. Automation therefore supports rather than replaces technical authority. After automated cross-checks complete, the workflow pauses through persistent checkpointing at a Human-in-the-Loop gate until the Technical Director reviews flagged exceptions and formally authorizes the status transition from quarantine to released inventory.",
        "To satisfy Section 7 of Resolution 4002 of 2007 and align AI governance with ISO/IEC 42001, every pipeline execution emits OpenTelemetry traces capturing trace_id, authorized actor identity, rule version, and exact timestamps for modifications. Pairing that telemetry with automated Evals over curated golden datasets prevents silent accuracy regressions and turns engineering observability into an inspection-ready audit trail.",
        "At QiA Consulting Group, we combine INVIMA and ISO 13485 regulatory judgment with typed, auditable hybrid pipelines to turn traceability into continuous audit readiness. Schedule a technical diagnostic session for your operation at https://qiacg.net/contacto",
      ],
    },
    cta: {
      heading: {
        es: "Estructure su trazabilidad INVIMA con automatización auditable.",
        en: "Structure your INVIMA traceability with auditable automation.",
      },
      body: {
        es: "En QiA Consulting Group integramos rigor normativo INVIMA e ISO 13485 con pipelines híbridos, tipados y auditables para transformar la trazabilidad en control operativo verificable. Agende un diagnóstico técnico para su operación.",
        en: "At QiA Consulting Group, we combine INVIMA and ISO 13485 regulatory judgment with typed, auditable hybrid pipelines to turn traceability into continuous audit readiness. Schedule a technical diagnostic session for your operation.",
      },
    },
  },
  {
    slug: "reporte-anual-tecnologia-controlada-invima-2027",
    publishedAt: "2026-12-10",
    readingTime: {
      es: "4 min de lectura",
      en: "4 min read",
    },
    category: {
      es: "Regulación Sanitaria · Tecnología Controlada",
      en: "Regulatory Affairs · Controlled Technology",
    },
    title: {
      es: "Reporte anual de tecnología controlada INVIMA: guía para enero a marzo de 2027",
      en: "INVIMA Controlled Technology Annual Report: Guide for January to March 2027",
    },
    summary: {
      es: "Guía técnica del reporte anual de equipos biomédicos de tecnología controlada ante el INVIMA (enero a marzo 2027) bajo el Decreto 4725 de 2005, la Circular Externa 500-1298-2013 Numeral 11 y la Resolución 4816 de 2008.",
      en: "Technical guide to Colombia's INVIMA annual reporting for controlled biomedical equipment (January to March 2027) under Decree 4725 of 2005, External Circular 500-1298-2013 Section 11, and Resolution 4816 of 2008.",
    },
    normativeRefs: [
      "Decreto 4725 de 2005 (Art. 24, Par. 3°)",
      "Circular Externa 500-1298-2013 (Numeral 11)",
      "Resolución 4816 de 2008",
    ],
    coverImage: {
      src: "/publicaciones/reporte-anual-tecnologia-controlada-invima-2027.jpg",
      alt: {
        es: "Consola clínica de equipo biomédico de tecnología controlada en entorno hospitalario",
        en: "Clinical console of controlled biomedical equipment in a hospital environment",
      },
    },
    pdfGuide: {
      href: "/docs/carrusel-tecnologia-controlada-invima-2027.pdf",
      downloadFilename: "guia-tecnologia-controlada-invima-2027-qia.pdf",
      title: {
        es: "Guía visual de reporte anual de tecnología controlada",
        en: "Controlled technology annual report visual guide",
      },
      description: {
        es: "Consulte o descargue la síntesis ejecutiva de seis láminas en formato PDF con la base legal, las ocho columnas oficiales de la Circular Externa 500-1298-2013 y el cierre técnico de diciembre.",
        en: "Read or download the six-slide executive PDF synthesis covering the legal mandate, the official eight columns under External Circular 500-1298-2013, and December technical reconciliation.",
      },
      label: {
        es: "Descargar guía visual en PDF (6 láminas)",
        en: "Download visual PDF guide (6 slides)",
      },
    },
    author: {
      name: "Sady Marcela López Ocampo",
      role: {
        es: "Fundadora y CEO · QiA Consulting Group",
        en: "Founder & CEO · QiA Consulting Group",
      },
      linkedin: "https://www.linkedin.com/in/sady-marcela-lopez-ocampo-609bb5181/",
    },
    sections: {
      es: [
        {
          paragraphs: [
            "Cada primer trimestre, titulares de permisos de comercialización en Colombia dedican semanas a reconstruir registros dispersos del año anterior para radicar el reporte anual de equipos biomédicos de tecnología controlada ante el INVIMA. Cuando la consolidación arranca en febrero, el equipo técnico suele descubrir brechas entre facturación, bodega e instalaciones clínicas que una disciplina mensual habría prevenido. Cerrar diciembre con información conciliada elimina reprocesos y protege la trazabilidad sanitaria.",
          ],
        },
        {
          heading: "Base normativa vigente y sujetos obligados",
          paragraphs: [
            "El mandato legal proviene del Artículo 24, Parágrafo 3° del Decreto 4725 de 2005 y se desarrolla en el Numeral 11 de la Circular Externa 500-1298-2013 del INVIMA. La obligación recae sobre titulares del permiso de comercialización de equipos biomédicos activos clases IIb y III, así como equipos biomédicos repotenciados del régimen de tecnología controlada.",
            "El informe cubre el año calendario vencido y se presenta en enero, febrero y marzo del año siguiente. Abarca los equipos importados, fabricados y vendidos en Colombia, junto con sus seriales, su ubicación geográfica e institucional y el reporte de eventos adversos serios ocurridos durante su uso clínico.",
          ],
        },
        {
          heading: "Estructura del informe según la Circular Externa 500-1298-2013",
          paragraphs: [
            "El Numeral 11 ordena elaborar el informe anual en medio magnético con la tabla oficial de ocho columnas: Nombre, Marca, Modelo, Cantidad, Seriales, Dirección, Ciudad y número de Permiso de Comercialización. Cada registro debe coincidir exactamente con el permiso vigente y con las entregas o instalaciones ejecutadas en el periodo.",
            "Además de esa matriz base, el titular debe consolidar las cantidades importadas, fabricadas y vendidas, la ubicación geográfica e institucional en cada IPS y la relación de eventos adversos serios con las acciones tomadas, en concordancia con el Programa Nacional de Tecnovigilancia reglamentado por la Resolución 4816 de 2008.",
            "Como buena práctica antes de radicar, conviene confirmar el canal oficial vigente dispuesto por la Dirección de Dispositivos Médicos y Otras Tecnologías y el Grupo de Tecnovigilancia del INVIMA. Históricamente la radicación ha operado en medio magnético y mediante el correo tecnoyreactivo@invima.gov.co, verificando si el instituto habilita un módulo en línea activo y conservando siempre el soporte de envío.",
          ],
        },
        {
          heading: "Por qué el cierre técnico se consolida en diciembre",
          paragraphs: [
            "El verdadero root cause de retrasos en marzo rara vez está en la tabla normativa. Surge cuando comercial, logística, servicio técnico y dirección técnica operan en silos durante el año. Un inventario de tecnología controlada funciona como la bitácora de una aeronave: reconstruir seriales y entregas meses después deja vacíos difíciles de sustentar en inspección.",
            "Una conciliación en diciembre cruza equipos en stock frente a unidades instaladas en IPS, corrige seriales incompletos, revisa vigencias de permisos y verifica la coherencia con los reportes FOREIA gestionados bajo la Resolución 4816 de 2008.",
          ],
        },
        {
          heading: "Dirección Técnica Asistida y control continuo",
          paragraphs: [
            "Sostener el compliance y el audit readiness exige disciplina mensual en lugar de carreras en marzo. Mediante Dirección Técnica Asistida (SDTA) y seguimiento continuo en QiA Postmercado, las empresas consolidan su maestro de productos, vigencias sanitarias, alertas FDA e INVIMA y registros de eventos adversos antes de enero.",
            "Si su empresa requiere auditar la trazabilidad de sus equipos de tecnología controlada frente a enero a marzo de 2027, agende un diagnóstico técnico en qiacg.net/contacto.",
          ],
        },
      ],
      en: [
        {
          paragraphs: [
            "Every first quarter, marketing permit holders in Colombia spend weeks reconstructing scattered records from the previous year to file the mandatory annual report for controlled biomedical equipment with INVIMA. When consolidation starts in February, regulatory teams often uncover discrepancies across invoicing, warehouse stock, and clinical installations that monthly governance would prevent. Closing December with reconciled data reduces rework and strengthens postmarket traceability.",
          ],
        },
        {
          heading: "Applicable legal framework and obligated entities",
          paragraphs: [
            "The legal mandate originates in Decree 4725 of 2005, Article 24, Paragraph 3, and is operationally specified in Section 11 of INVIMA External Circular 500-1298-2013. The requirement applies to marketing permit holders of active Class IIb and Class III biomedical equipment as well as authorized refurbished biomedical devices governed under Colombia's controlled technology regime.",
            "The annual report covers the preceding calendar year and must be submitted during the first quarter window of January, February, and March. Its scope encompasses all biomedical equipment imported, manufactured, and sold in Colombia, including unit traceability, individual serial numbers, geographic and institutional placement, and serious adverse event reports observed during clinical use.",
          ],
        },
        {
          heading: "Report structure under External Circular 500-1298-2013",
          paragraphs: [
            "Section 11 of External Circular 500-1298-2013 requires preparing the annual report in magnetic medium using an official eight-column table: Name, Brand, Model, Quantity, Serial Numbers, Address, City, and Marketing Permit Number. Every entry must align accurately with the active marketing permit and the commercial delivery or installation records issued during the reporting period.",
            "Alongside that core table, the permit holder must state total imported, manufactured, and sold unit quantities, exact geographic and institutional locations across receiving healthcare providers, and a summary of serious adverse events recorded during clinical operation together with the actions taken, fully aligned with Colombia's National Technovigilance Program under Resolution 4816 of 2008.",
            "As standard regulatory practice prior to submission, permit holders should always confirm the active official filing channel designated by INVIMA's Directorate of Medical Devices and Other Technologies and its Technovigilance Group. Historically, submissions have been received in magnetic medium and via the institutional email tecnoyreactivo@invima.gov.co, always verifying whether INVIMA enables an active online module for the relevant filing cycle and retaining complete submission proof.",
          ],
        },
        {
          heading: "Why technical reconciliation belongs in December",
          paragraphs: [
            "The root cause of first-quarter omissions is rarely the reporting table itself. It emerges when sales, warehouse logistics, biomedical service, and technical direction work in silos throughout the year. Controlled equipment traceability operates like an aircraft maintenance logbook: rebuilding serial histories and hospital handovers months later creates gaps that are difficult to defend during inspection.",
            "A structured December reconciliation aligns units held in stock against devices installed at healthcare institutions, corrects missing or inconsistent serial numbers, validates active marketing permits, and checks alignment with FOREIA filings and postmarket records managed under Resolution 4816 of 2008.",
          ],
        },
        {
          heading: "Assisted Technical Direction and ongoing governance",
          paragraphs: [
            "Sustaining compliance and audit readiness depends on steady monthly controls rather than reactive March sprints. Through QiA's Assisted Technical Direction (SDTA) model and structured tracking in QiA Postmercado, organizations maintain up-to-date product registries, permit expirations, FDA and INVIMA safety alert reviews, and adverse event traceability before January begins.",
            "If your organization needs a technical audit of controlled biomedical equipment traceability ahead of the January to March 2027 window, schedule a diagnostic assessment at qiacg.net/contacto.",
          ],
        },
      ],
    },
    paragraphs: {
      es: [
        "Cada primer trimestre, titulares de permisos de comercialización en Colombia dedican semanas a reconstruir registros dispersos del año anterior para radicar el reporte anual de equipos biomédicos de tecnología controlada ante el INVIMA. Cuando la consolidación arranca en febrero, el equipo técnico suele descubrir brechas entre facturación, bodega e instalaciones clínicas que una disciplina mensual habría prevenido. Cerrar diciembre con información conciliada elimina reprocesos y protege la trazabilidad sanitaria.",
        "El mandato legal proviene del Artículo 24, Parágrafo 3° del Decreto 4725 de 2005 y se desarrolla en el Numeral 11 de la Circular Externa 500-1298-2013 del INVIMA. La obligación recae sobre titulares del permiso de comercialización de equipos biomédicos activos clases IIb y III, así como equipos biomédicos repotenciados del régimen de tecnología controlada.",
        "El informe cubre el año calendario vencido y se presenta en enero, febrero y marzo del año siguiente. Abarca los equipos importados, fabricados y vendidos en Colombia, junto con sus seriales, su ubicación geográfica e institucional y el reporte de eventos adversos serios ocurridos durante su uso clínico.",
        "El Numeral 11 ordena elaborar el informe anual en medio magnético con la tabla oficial de ocho columnas: Nombre, Marca, Modelo, Cantidad, Seriales, Dirección, Ciudad y número de Permiso de Comercialización. Cada registro debe coincidir exactamente con el permiso vigente y con las entregas o instalaciones ejecutadas en el periodo.",
        "Además de esa matriz base, el titular debe consolidar las cantidades importadas, fabricadas y vendidas, la ubicación geográfica e institucional en cada IPS y la relación de eventos adversos serios con las acciones tomadas, en concordancia con el Programa Nacional de Tecnovigilancia reglamentado por la Resolución 4816 de 2008.",
        "Como buena práctica antes de radicar, conviene confirmar el canal oficial vigente dispuesto por la Dirección de Dispositivos Médicos y Otras Tecnologías y el Grupo de Tecnovigilancia del INVIMA. Históricamente la radicación ha operado en medio magnético y mediante el correo tecnoyreactivo@invima.gov.co, verificando si el instituto habilita un módulo en línea activo y conservando siempre el soporte de envío.",
        "El verdadero root cause de retrasos en marzo rara vez está en la tabla normativa. Surge cuando comercial, logística, servicio técnico y dirección técnica operan en silos durante el año. Un inventario de tecnología controlada funciona como la bitácora de una aeronave: reconstruir seriales y entregas meses después deja vacíos difíciles de sustentar en inspección.",
        "Una conciliación en diciembre cruza equipos en stock frente a unidades instaladas en IPS, corrige seriales incompletos, revisa vigencias de permisos y verifica la coherencia con los reportes FOREIA gestionados bajo la Resolución 4816 de 2008.",
        "Sostener el compliance y el audit readiness exige disciplina mensual en lugar de carreras en marzo. Mediante Dirección Técnica Asistida (SDTA) y seguimiento continuo en QiA Postmercado, las empresas consolidan su maestro de productos, vigencias sanitarias, alertas FDA e INVIMA y registros de eventos adversos antes de enero.",
        "Si su empresa requiere auditar la trazabilidad de sus equipos de tecnología controlada frente a enero a marzo de 2027, agende un diagnóstico técnico en qiacg.net/contacto.",
      ],
      en: [
        "Every first quarter, marketing permit holders in Colombia spend weeks reconstructing scattered records from the previous year to file the mandatory annual report for controlled biomedical equipment with INVIMA. When consolidation starts in February, regulatory teams often uncover discrepancies across invoicing, warehouse stock, and clinical installations that monthly governance would prevent. Closing December with reconciled data reduces rework and strengthens postmarket traceability.",
        "The legal mandate originates in Decree 4725 of 2005, Article 24, Paragraph 3, and is operationally specified in Section 11 of INVIMA External Circular 500-1298-2013. The requirement applies to marketing permit holders of active Class IIb and Class III biomedical equipment as well as authorized refurbished biomedical devices governed under Colombia's controlled technology regime.",
        "The annual report covers the preceding calendar year and must be submitted during the first quarter window of January, February, and March. Its scope encompasses all biomedical equipment imported, manufactured, and sold in Colombia, including unit traceability, individual serial numbers, geographic and institutional placement, and serious adverse event reports observed during clinical use.",
        "Section 11 of External Circular 500-1298-2013 requires preparing the annual report in magnetic medium using an official eight-column table: Name, Brand, Model, Quantity, Serial Numbers, Address, City, and Marketing Permit Number. Every entry must align accurately with the active marketing permit and the commercial delivery or installation records issued during the reporting period.",
        "Alongside that core table, the permit holder must state total imported, manufactured, and sold unit quantities, exact geographic and institutional locations across receiving healthcare providers, and a summary of serious adverse events recorded during clinical operation together with the actions taken, fully aligned with Colombia's National Technovigilance Program under Resolution 4816 of 2008.",
        "As standard regulatory practice prior to submission, permit holders should always confirm the active official filing channel designated by INVIMA's Directorate of Medical Devices and Other Technologies and its Technovigilance Group. Historically, submissions have been received in magnetic medium and via the institutional email tecnoyreactivo@invima.gov.co, always verifying whether INVIMA enables an active online module for the relevant filing cycle and retaining complete submission proof.",
        "The root cause of first-quarter omissions is rarely the reporting table itself. It emerges when sales, warehouse logistics, biomedical service, and technical direction work in silos throughout the year. Controlled equipment traceability operates like an aircraft maintenance logbook: rebuilding serial histories and hospital handovers months later creates gaps that are difficult to defend during inspection.",
        "A structured December reconciliation aligns units held in stock against devices installed at healthcare institutions, corrects missing or inconsistent serial numbers, validates active marketing permits, and checks alignment with FOREIA filings and postmarket records managed under Resolution 4816 of 2008.",
        "Sustaining compliance and audit readiness depends on steady monthly controls rather than reactive March sprints. Through QiA's Assisted Technical Direction (SDTA) model and structured tracking in QiA Postmercado, organizations maintain up-to-date product registries, permit expirations, FDA and INVIMA safety alert reviews, and adverse event traceability before January begins.",
        "If your organization needs a technical audit of controlled biomedical equipment traceability ahead of the January to March 2027 window, schedule a diagnostic assessment at qiacg.net/contacto.",
      ],
    },
    cta: {
      heading: {
        es: "Concilie su trazabilidad antes de la ventana enero a marzo de 2027.",
        en: "Reconcile your traceability ahead of the January to March 2027 window.",
      },
      body: {
        es: "Si su empresa requiere auditar la trazabilidad de sus equipos biomédicos de tecnología controlada o estructurar su Dirección Técnica Asistida, conversemos sobre el estado actual de su operación.",
        en: "If your organization needs a technical audit of controlled biomedical equipment traceability or wants to structure Assisted Technical Direction, let us review the current status of your operation.",
      },
    },
  },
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
      downloadFilename: "guia-inspeccion-ccaa-invima-qia.pdf",
      title: {
        es: "Guía visual de inspección CCAA",
        en: "CCAA inspection visual guide",
      },
      description: {
        es: "Consulte o descargue la síntesis ejecutiva de seis láminas en formato PDF para compartir con su equipo técnico.",
        en: "Read or download the six-slide executive PDF synthesis to share with your technical team.",
      },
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
