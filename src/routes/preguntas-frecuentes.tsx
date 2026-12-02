import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { buildPageHead } from "@/lib/seo";

interface FaqEntry {
  qEs: string;
  qEn: string;
  aEs: string;
  aEn: string;
}

interface FaqGroup {
  titleEs: string;
  titleEn: string;
  items: FaqEntry[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    titleEs: "Almacenamiento y Certificación CCAA",
    titleEn: "Storage and CCAA Certification",
    items: [
      {
        qEs: "¿Necesito tener un área específica para almacenar los dispositivos que fabrico o importo?",
        qEn: "Do I need a dedicated area to store the devices I manufacture or import?",
        aEs: "Sí. El INVIMA exige áreas claramente delimitadas para recepción, almacenamiento, cuarentena, devoluciones, acondicionamiento y despacho. Estas zonas deben estar separadas físicamente y cumplir condiciones de higiene, orden y control ambiental.",
        aEn: "Yes. INVIMA requires clearly defined areas for reception, storage, quarantine, returns, conditioning, and dispatch. These zones must be physically separated and meet hygiene, organization, and environmental control standards.",
      },
      {
        qEs: "¿Puedo usar una vivienda como bodega o área de almacenamiento?",
        qEn: "Can I use a residential home as a warehouse or storage area?",
        aEs: "No. Las instalaciones no pueden ubicarse dentro de viviendas ni en espacios improvisados. Deben ser áreas exclusivas para actividades de almacenamiento y gestión de dispositivos médicos.",
        aEn: "No. Facilities cannot be located inside residences or improvised spaces. They must be exclusive areas dedicated to medical device storage and management.",
      },
      {
        qEs: "¿Qué tipo de control ambiental debo garantizar en mi bodega?",
        qEn: "What environmental controls must I maintain in my warehouse?",
        aEs: "Debe controlar temperatura, humedad, iluminación y ventilación según los requisitos del fabricante del producto. Además, debe monitorear y registrar esos valores de manera periódica.",
        aEn: "You must control temperature, humidity, lighting, and ventilation according to the product manufacturer's specifications, and monitor and record those readings periodically.",
      },
      {
        qEs: "¿Quién debe ser el Director Técnico y qué funciones tiene?",
        qEn: "Who should serve as Technical Director and what are their responsibilities?",
        aEs: "Debe ser un profesional de un área afín a los dispositivos médicos, con experiencia demostrable. Es responsable de aprobar inspecciones, acondicionamientos, rechazos, devoluciones, autorizaciones y decisiones sobre la calidad del producto.",
        aEn: "The Technical Director must be a qualified professional in a medical-device-related field with verifiable experience, responsible for approving inspections, conditioning, rejections, returns, releases, and product quality decisions.",
      },
      {
        qEs: "¿Necesito un organigrama para mi empresa?",
        qEn: "Does my company need an organizational chart?",
        aEs: "Sí. Debe existir un organigrama actualizado que muestre la estructura jerárquica, incluyendo al personal tercerizado.",
        aEn: "Yes. An up-to-date organizational chart reflecting the reporting structure, including outsourced personnel, is mandatory.",
      },
      {
        qEs: "¿Tengo que documentar mis procedimientos internos?",
        qEn: "Do I have to document internal procedures?",
        aEs: "Sí. El INVIMA exige manuales y procedimientos codificados, vigentes y aprobados formalmente por el Director Técnico.",
        aEn: "Yes. INVIMA requires codified, current manuals and procedures formally approved by the Technical Director.",
      },
    ],
  },
  {
    titleEs: "Dirección Técnica e INVIMA",
    titleEn: "Technical Direction and INVIMA",
    items: [
      {
        qEs: "¿Qué actividades regulatorias debe ejecutar mi Director Técnico?",
        qEn: "What regulatory activities must my Technical Director perform?",
        aEs: "Auditorías internas, control de cambios, gestión de quejas, tecnovigilancia, reportes ante el INVIMA, control documental y supervisión de las condiciones sanitarias.",
        aEn: "Internal audits, change control, complaint handling, technovigilance, INVIMA filings, document control, and oversight of sanitary conditions.",
      },
      {
        qEs: "¿Qué pasa si no documentamos esas actividades?",
        qEn: "What happens if those activities are not documented?",
        aEs: "Aunque se realicen, ante una visita del INVIMA solo cuenta lo que está documentado. La falta de evidencia es una causal habitual de hallazgos críticos.",
        aEn: "Even when activities are carried out, during an INVIMA inspection only documented records count. Missing evidence is a primary cause of critical findings.",
      },
      {
        qEs: "¿Qué es el Sistema de Dirección Técnica Asistida?",
        qEn: "What is the Assisted Technical Direction System?",
        aEs: "Un modelo en el que QiA ejecuta y documenta de forma periódica las actividades regulatorias de su Director Técnico, dejando evidencia auditable y un sistema en operación continua.",
        aEn: "A model in which QiA periodically executes and documents the regulatory activities of your Technical Director, maintaining auditable records and a continuously operating system.",
      },
    ],
  },
  {
    titleEs: "ISO y sistemas de gestión",
    titleEn: "ISO and management systems",
    items: [
      {
        qEs: "¿Qué diferencia hay entre ISO 9001 e ISO 13485?",
        qEn: "What is the difference between ISO 9001 and ISO 13485?",
        aEs: "ISO 9001 aplica a cualquier organización; ISO 13485 es específica para dispositivos médicos y exige controles regulatorios, de gestión de riesgos y trazabilidad mucho más estrictos.",
        aEn: "ISO 9001 applies to any organization, whereas ISO 13485 is specific to medical devices and requires stricter regulatory, risk management, and traceability controls.",
      },
      {
        qEs: "¿Cuánto demora certificarse?",
        qEn: "How long does certification take?",
        aEs: "Depende del estado del sistema actual. Un proyecto promedio toma entre cuatro y ocho meses con acompañamiento continuo.",
        aEn: "It depends on the starting maturity of your system. An average project takes between four and eight months with continuous support.",
      },
      {
        qEs: "¿Acompañan también en la auditoría del ente certificador?",
        qEn: "Do you also support the certification body audit?",
        aEs: "Sí. Preparamos al equipo, simulamos la auditoría y acompañamos la visita oficial para reducir el riesgo de hallazgos.",
        aEn: "Yes. We prepare your team, run mock audits, and support you throughout the official audit visit to mitigate findings.",
      },
    ],
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.qEs,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.aEs,
      },
    })),
  ),
};

export const Route = createFileRoute("/preguntas-frecuentes")({
  head: () =>
    buildPageHead({
      title: "Preguntas Frecuentes · QiA Consulting Group",
      description:
        "Respuestas técnicas sobre certificación CCAA, almacenamiento de dispositivos médicos, Dirección Técnica Asistida, INVIMA y normas ISO 9001 e ISO 13485.",
      path: "/preguntas-frecuentes",
    }),
  component: FaqPage,
});

function FaqPage() {
  const { lang, t } = useLanguage();

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      <section className="relative pt-32 pb-20 overflow-hidden border-b border-border/40">
        <div className="absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-5 animate-fade-up">
            {t("Preguntas Frecuentes", "Frequently Asked Questions")}
          </p>
          <h1
            className="font-display text-5xl md:text-7xl leading-[1.05] text-cream max-w-4xl animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            {t("Respuestas claras sobre", "Clear answers about")}{" "}
            <span className="italic text-gradient-gold">{t("normativa", "regulations")}</span>,{" "}
            {t("certificaciones e INVIMA.", "certifications and INVIMA.")}
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x space-y-16">
          {FAQ_GROUPS.map((g, gi) => (
            <Reveal key={g.titleEs} delay={gi * 80}>
              <div className="grid md:grid-cols-12 gap-8">
                <div className="md:col-span-4">
                  <h2 className="font-display text-2xl md:text-3xl text-cream sticky top-28">
                    {lang === "en" ? g.titleEn : g.titleEs}
                  </h2>
                  <div className="hairline w-16 mt-4" />
                </div>
                <div className="md:col-span-8 space-y-2">
                  {g.items.map((item, i) => (
                    <FaqItem
                      key={i}
                      q={lang === "en" ? item.qEn : item.qEs}
                      a={lang === "en" ? item.aEn : item.aEs}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-border/60 bg-card/60 overflow-hidden hover:border-gold/40 transition">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-6 text-left p-6 cursor-pointer"
      >
        <span className="text-base md:text-lg text-cream font-medium">{q}</span>
        <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 text-gold shrink-0">
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      <div
        className="grid transition-all duration-300"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm md:text-base text-muted-foreground leading-relaxed">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}
