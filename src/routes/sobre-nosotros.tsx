import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import sady from "@/assets/sady-lopez.jpg";
import { Award, Cpu, HeartHandshake, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/sobre-nosotros")({
  head: () =>
    buildPageHead({
      title: "Sobre nosotros · QiA Consulting Group",
      description:
        "Excelencia técnica, integridad y automatización en regulación sanitaria INVIMA y sistemas de gestión ISO. Conozca la historia y el liderazgo técnico de Sady Marcela López Ocampo.",
      path: "/sobre-nosotros",
    }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Award,
      title: t("Excelencia técnica", "Technical excellence"),
      desc: t(
        "Criterios ISO y requisitos INVIMA aplicados con precisión de ingeniería en cada entregable y auditoría.",
        "ISO standards and INVIMA requirements applied with engineering precision in every deliverable and audit.",
      ),
    },
    {
      icon: Cpu,
      title: t("Plataformas e Inteligencia Artificial", "Platforms and Artificial Intelligence"),
      desc: t(
        "Automatización real mediante software propio y RPA para sostener evidencia auditable sin trámites manuales repetitivos.",
        "Real automation powered by proprietary software and RPA to sustain auditable evidence without repetitive manual work.",
      ),
    },
    {
      icon: HeartHandshake,
      title: t("Acompañamiento continuo", "Sustained partnership"),
      desc: t(
        "Relaciones técnicas de largo plazo enfocadas en la estabilidad operativa y el cumplimiento permanente de su organización.",
        "Long-term technical partnerships focused on operational stability and permanent compliance for your organization.",
      ),
    },
  ];

  const credentials = [
    t(
      "Ingeniera Electrónica, Universidad de Ibagué",
      "Electronics Engineer, Universidad de Ibagué",
    ),
    t(
      "Magíster en Ingeniería Biomédica (M.Sc.), Universidad Nacional de Colombia",
      "M.Sc. in Biomedical Engineering, Universidad Nacional de Colombia",
    ),
    t(
      "Especialista en Sistemas de Gestión de Productos Sanitarios ISO 13485, Universidad Europea Miguel de Cervantes (UEMC)",
      "Specialist in Medical Device Quality Management Systems ISO 13485, Universidad Europea Miguel de Cervantes (UEMC)",
    ),
    t(
      "Auditora Interna ISO 13485, SGS Academy Colombia",
      "ISO 13485 Internal Auditor, SGS Academy Colombia",
    ),
    t(
      "Auditora Interna ISO/IEC 42001:2023 en Sistemas de Gestión de Inteligencia Artificial, Bureau Veritas (2026)",
      "ISO/IEC 42001:2023 Artificial Intelligence Management Systems Internal Auditor, Bureau Veritas (2026)",
    ),
  ];

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t("Sobre nosotros", "About us")}
        title={
          <>
            {t("Excelencia, integridad e", "Excellence, integrity and")}{" "}
            <span className="italic text-gradient-gold">{t("innovación", "innovation")}</span>{" "}
            {t("en cada proceso.", "in every process.")}
          </>
        }
        subtitle={t(
          "Acompañamos a organizaciones del sector salud, dispositivos médicos y manufactura a operar con disciplina regulatoria y evidencia trazable.",
          "We help healthcare, medical device, and manufacturing organizations operate with regulatory discipline and traceable evidence.",
        )}
      />

      {/* HISTORY */}
      <section className="py-24">
        <div className="container-x grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">
              {t("Nuestra historia", "Our history")}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-cream leading-tight">
              {t("De la consultoría tradicional a un modelo que", "From traditional consulting to a model that")}{" "}
              <span className="italic text-gold">
                {t("integra ejecución y tecnología", "integrates execution and technology")}
              </span>
              .
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-7 space-y-5 text-base text-muted-foreground leading-relaxed">
            <p>
              {t(
                "QiA Consulting Group nació para resolver un problema concreto del sector salud: sistemas de gestión y trámites regulatorios fragmentados que generan reprocesos, demoras y exposición innecesaria en inspecciones oficiales.",
                "QiA Consulting Group was founded to solve a concrete healthcare challenge: fragmented management systems and regulatory processes that generate rework, delays, and avoidable exposure during official inspections.",
              )}
            </p>
            <p>
              {t(
                "Durante más de quince años de trayectoria acumulada en el sector, hemos acompañado a fabricantes, importadores de dispositivos médicos y desarrolladores de tecnología sanitaria en la obtención y sostenimiento de certificaciones críticas ante el INVIMA y entes certificadores ISO.",
                "Drawing on more than fifteen years of accumulated industry experience, we have supported manufacturers, medical device importers, and health technology developers in obtaining and sustaining critical INVIMA and ISO certifications.",
              )}
            </p>
            <p>
              {t(
                "Hoy integramos nuestras",
                "Today we integrate our",
              )}{" "}
              <span className="text-gold-soft">
                {t("plataformas propias, RPA e Inteligencia Artificial", "proprietary platforms, RPA, and Artificial Intelligence")}
              </span>{" "}
              {t(
                "en la operación cotidiana para que el cumplimiento de su empresa se sostenga mes a mes con evidencia verificable.",
                "into daily operations so your company sustains compliance month after month with verifiable evidence.",
              )}
            </p>
          </Reveal>
        </div>
      </section>

      {/* VISION */}
      <section className="py-20 bg-navy border-y border-border/40">
        <div className="container-x text-center max-w-4xl mx-auto">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-6">
              {t("Nuestra visión", "Our vision")}
            </p>
            <blockquote className="font-display text-3xl md:text-5xl italic leading-tight text-cream">
              “{t("Liderar la", "Lead the")}{" "}
              <span className="text-gradient-gold not-italic">{t("evolución", "evolution")}</span>{" "}
              {t(
                "del cumplimiento normativo y la eficiencia operativa.",
                "of regulatory compliance and operational efficiency.",
              )}
              ”
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24">
        <div className="container-x">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl text-cream max-w-2xl">
              {t("Lo que define nuestro", "What defines our")}{" "}
              <span className="italic text-gold">{t("método", "method")}</span>.
            </h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-border/60 bg-card/70 p-8 hover:border-gold/60 transition">
                  <v.icon size={28} className="text-gold" strokeWidth={1.5} />
                  <h3 className="font-display text-xl text-cream mt-5">{v.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="py-24 bg-navy">
        <div className="container-x grid md:grid-cols-12 gap-12 items-center">
          <Reveal className="md:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute -inset-4 rounded-full bg-gradient-gold opacity-20 blur-2xl" />
              <img
                src={sady}
                alt="Sady Marcela López Ocampo"
                width={640}
                height={426}
                className="relative rounded-full w-full h-full object-cover shadow-elevated border border-gold/25"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">
              {t("Liderazgo y respaldo técnico", "Leadership and technical credentials")}
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-cream">
              Sady Marcela López Ocampo
            </h2>
            <p className="mt-2 text-gold-soft">{t("Fundadora y CEO", "Founder & CEO")}</p>
            <div className="hairline w-24 my-6" />
            <p className="text-base text-muted-foreground leading-relaxed">
              {t(
                "Con más de quince años liderando dirección técnica, asuntos regulatorios ante el INVIMA y sistemas de gestión para compañías internacionales y locales de dispositivos médicos y tecnología en salud, dirige directamente la estrategia técnica y los estándares de auditoría de QiA Consulting Group.",
                "With more than fifteen years leading technical direction, INVIMA regulatory affairs, and quality systems for international and local medical device and health technology companies, she directly leads the technical strategy and audit standards of QiA Consulting Group.",
              )}
            </p>

            <ul className="mt-6 space-y-2.5">
              {credentials.map((cred) => (
                <li key={cred} className="flex items-start gap-2.5 text-sm text-foreground/85">
                  <CheckCircle2 size={16} className="text-gold mt-0.5 shrink-0" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-medium text-primary-foreground shadow-gold"
              >
                {t("Agendar conversación", "Schedule a conversation")} <ArrowUpRight size={16} />
              </Link>
              <a
                href="https://www.linkedin.com/in/sady-marcela-lopez-ocampo-609bb5181/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-3 text-sm font-medium text-gold hover:bg-gold/10 transition"
              >
                {t("Perfil en LinkedIn", "LinkedIn Profile")} <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}

function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
}) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden border-b border-border/40">
      <div className="absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-gold/5 blur-3xl" />
      <div className="container-x relative">
        <p className="text-xs uppercase tracking-[0.25em] text-gold mb-5 animate-fade-up">
          {eyebrow}
        </p>
        <h1
          className="font-display text-5xl md:text-7xl leading-[1.05] text-cream max-w-4xl animate-fade-up"
          style={{ animationDelay: "100ms" }}
        >
          {title}
        </h1>
        <p
          className="mt-7 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
