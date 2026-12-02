import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import heroBg from "@/assets/hero-bg.jpg";
import servicesBg from "@/assets/services-bg.jpg";
import { useLanguage } from "@/components/LanguageContext";
import { PUBLICACIONES, formatPublicationDate } from "@/data/publicaciones";
import { buildPageHead } from "@/lib/seo";
import {
  ShieldCheck,
  Cpu,
  Workflow,
  TrendingUp,
  ArrowUpRight,
  FileCheck2,
  Stethoscope,
  Building2,
  ClipboardCheck,
  FileDown,
  Calendar,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "QiA Consulting Group · Regulación Sanitaria INVIMA, ISO y Dirección Técnica Asistida",
      description:
        "Consultoría experta en regulación sanitaria INVIMA, certificación y recertificación CCAA, CCS, normas ISO 9001, ISO 13485, ISO/IEC 27001 e ISO/IEC 42001 y Dirección Técnica Asistida en Colombia.",
      path: "/",
    }),
  component: HomePage,
});

function HomePage() {
  const { lang, t } = useLanguage();
  const latestPost = PUBLICACIONES[0];

  const services = [
    {
      icon: Workflow,
      hash: "arquitectura",
      title: t("Arquitectura de Procesos y Transformación Digital", "Process Architecture & Digital Transformation"),
      desc: t(
        "Rediseño de flujos regulatorios y automatización con herramientas propias para reducir reprocesos y sostener trazabilidad auditable.",
        "Redesign of regulatory workflows and automation with proprietary tools to cut rework and sustain auditable traceability.",
      ),
    },
    {
      icon: FileCheck2,
      hash: "invima",
      title: t("Consultoría Regulatoria INVIMA", "INVIMA Regulatory Consulting"),
      desc: t(
        "Registros sanitarios, certificación y recertificación CCAA para dispositivos médicos y RDIV, condiciones sanitarias CCS y código UDI.",
        "Sanitary registrations, CCAA certification and recertification for medical devices and IVDs, CCS manufacturing compliance, and UDI coding.",
      ),
    },
    {
      icon: Building2,
      hash: "iso",
      title: t("Sistemas de Gestión ISO", "ISO Management Systems"),
      desc: t(
        "Implementación, auditoría interna y mantenimiento bajo ISO 9001, ISO 13485, ISO/IEC 27001 e ISO/IEC 42001 para salud y software médico.",
        "Implementation, internal audit, and maintenance under ISO 9001, ISO 13485, ISO/IEC 27001, and ISO/IEC 42001 for healthcare and medical software.",
      ),
    },
    {
      icon: Stethoscope,
      hash: "sdta",
      title: t("Dirección Técnica Asistida (SDTA)", "Assisted Technical Direction (SDTA)"),
      desc: t(
        "Ejecución periódica y documentada de las actividades regulatorias ante el INVIMA, soportada en tres plataformas propias en operación.",
        "Periodic, documented execution of INVIMA regulatory obligations backed by three proprietary platforms in live operation.",
      ),
    },
  ];

  const pillars = [
    {
      icon: ShieldCheck,
      title: t("Especialistas en salud", "Healthcare specialists"),
      desc: t(
        "Dominio verificado de normatividad INVIMA e ISO para dispositivos médicos, equipos biomédicos, reactivos de diagnóstico y software médico.",
        "Verified command of INVIMA and ISO regulations for medical devices, biomedical equipment, in vitro diagnostics, and medical software.",
      ),
    },
    {
      icon: Cpu,
      title: t("Plataformas propias y automatización", "Proprietary platforms and automation"),
      desc: t(
        "Operación soportada en software propio, RPA e Inteligencia Artificial para eliminar registros manuales dispersos y errores repetitivos.",
        "Operations backed by proprietary software, RPA, and Artificial Intelligence to eliminate scattered manual records and repetitive errors.",
      ),
    },
    {
      icon: ClipboardCheck,
      title: t("Ejecución con trazabilidad", "Traceable execution"),
      desc: t(
        "Acompañamiento desde el diagnóstico inicial hasta la inspección oficial o auditoría de certificación, con evidencia fechada en cada etapa.",
        "Support from initial gap assessment through official inspection or certification audit, with dated evidence at every stage.",
      ),
    },
    {
      icon: TrendingUp,
      title: t("Enfoque operativo", "Operational discipline"),
      desc: t(
        "Sistemas diseñados para sostener el compliance cotidiano de su equipo y reducir la carga administrativa sin comprometer rigor técnico.",
        "Systems engineered to sustain daily team compliance and reduce administrative overhead without compromising technical rigor.",
      ),
    },
  ];

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden -mt-20 pt-20">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
          <div className="absolute inset-0 bg-navy-deep/40" />
        </div>

        <div className="container-x relative z-10 py-24">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy-deep/40 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-gold backdrop-blur animate-fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              QiA Consulting Group · Colombia
            </div>

            <h1
              className="mt-7 font-display text-5xl md:text-7xl lg:text-[5.25rem] leading-[1.02] text-cream animate-fade-up"
              style={{ animationDelay: "120ms" }}
            >
              {t("Cumplimiento normativo,", "Regulatory compliance,")}
              <br />
              <span className="italic text-gradient-gold">{t("redefinido", "redefined")}</span>{" "}
              {t("para líderes.", "for leaders.")}
            </h1>

            <p
              className="mt-8 max-w-2xl text-lg md:text-xl text-foreground/80 leading-relaxed animate-fade-up"
              style={{ animationDelay: "240ms" }}
            >
              {t(
                "Diseñamos, implementamos y sostenemos sistemas de gestión y habilitaciones sanitarias que reducen la carga operativa y mantienen el audit readiness permanente de su organización en Colombia.",
                "We design, implement, and sustain management systems and sanitary certifications that cut operational burden and maintain permanent audit readiness for your organization in Colombia.",
              )}
            </p>

            <div
              className="mt-10 flex flex-wrap gap-4 animate-fade-up"
              style={{ animationDelay: "360ms" }}
            >
              <Link
                to="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-gold hover:-translate-y-0.5 transition"
              >
                {t("Agende una reunión", "Book a meeting")}{" "}
                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/25 px-7 py-3.5 text-sm font-medium text-foreground hover:border-gold hover:text-gold transition"
              >
                {t("Conozca nuestros servicios", "Explore our services")}
              </Link>
            </div>

            <dl
              className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 max-w-4xl animate-fade-up"
              style={{ animationDelay: "500ms" }}
            >
              {[
                [t("+15 años", "+15 years"), t("de experiencia regulatoria", "of regulatory experience")],
                ["INVIMA", t("trámites end-to-end", "end-to-end filings")],
                ["ISO 9001 · 13485 · 42001", t("sistemas de gestión e IA", "quality, medical & AI standards")],
                ["100%", t("auditorías superadas", "passed audits")],
              ].map(([k, v]) => (
                <div key={k} className="border-l border-gold/40 pl-4">
                  <dt className="font-display text-xl md:text-2xl text-gold leading-snug">{k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* VISION QUOTE */}
      <section className="py-28 border-y border-border/40 bg-navy">
        <div className="container-x grid md:grid-cols-12 gap-10 items-center">
          <Reveal className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
              {t("Nuestra visión", "Our vision")}
            </p>
            <div className="hairline w-24" />
          </Reveal>
          <Reveal delay={120} className="md:col-span-7">
            <blockquote className="font-display text-3xl md:text-5xl leading-tight text-cream italic">
              “{t("Liderar la", "Lead the")}{" "}
              <span className="text-gradient-gold not-italic">{t("evolución", "evolution")}</span>{" "}
              {t(
                "del cumplimiento normativo y la eficiencia operativa.",
                "of regulatory compliance and operational efficiency.",
              )}
              ”
            </blockquote>
            <p className="mt-8 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
              {t(
                "QiA Consulting Group acompaña a empresas del sector salud, fabricantes e importadores de dispositivos médicos, reactivos de diagnóstico y desarrolladores de software médico a cumplir con los requisitos del",
                "QiA Consulting Group supports healthcare companies, medical device and IVD manufacturers and importers, and medical software developers in meeting",
              )}{" "}
              <span className="text-gold-soft">INVIMA</span>{" "}
              {t(
                "y a implementar, certificar y mantener sistemas de gestión bajo las normas",
                "requirements and implementing, certifying, and sustaining management systems under",
              )}{" "}
              <span className="text-gold-soft">
                ISO 9001, ISO 13485, ISO/IEC 27001 e ISO/IEC 42001
              </span>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src={servicesBg} alt="" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="container-x relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">
                {t("Servicios", "Services")}
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-cream max-w-xl leading-tight">
                {t("Cuatro líneas técnicas para respaldar su", "Four technical lines supporting your")}{" "}
                <span className="italic text-gold">{t("operación", "operation")}</span>.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 text-sm text-gold hover:gap-3 transition-all"
              >
                {t("Ver portafolio completo", "View full portfolio")} <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <Reveal key={s.hash} delay={i * 80}>
                <Link
                  to="/servicios"
                  hash={s.hash}
                  className="group relative block h-full rounded-2xl border border-border/60 bg-card/70 backdrop-blur p-7 hover:border-gold/60 hover:bg-card transition-all hover:-translate-y-1"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-gold text-primary-foreground shadow-gold">
                    <s.icon size={22} />
                  </div>
                  <h3 className="font-display text-xl text-cream mt-6">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <ArrowUpRight
                    size={18}
                    className="absolute top-6 right-6 text-muted-foreground group-hover:text-gold transition"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY QIA */}
      <section className="py-28 bg-navy">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">
              {t("Criterio técnico", "Technical approach")}
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-cream max-w-3xl leading-tight">
              {t("Cuatro pilares que sostienen la operación de su", "Four pillars supporting the operation of your")}{" "}
              <span className="italic text-gold">{t("organización", "organization")}</span>.
            </h2>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border/60 rounded-2xl overflow-hidden border border-border/60">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className="bg-navy-deep">
                <div className="h-full p-8 group hover:bg-card transition">
                  <p.icon size={28} className="text-gold" strokeWidth={1.5} />
                  <h3 className="font-display text-xl text-cream mt-5">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT PUBLICATIONS */}
      {latestPost && (
        <section className="py-24 border-b border-border/40">
          <div className="container-x">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">
                  {t("Publicaciones recientes", "Recent insights")}
                </p>
                <h2 className="font-display text-3xl md:text-5xl text-cream max-w-2xl leading-tight">
                  {t("Criterio regulatorio aplicado a la", "Regulatory analysis grounded in")}{" "}
                  <span className="italic text-gold">{t("práctica", "practice")}</span>.
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <Link
                  to="/publicaciones"
                  className="inline-flex items-center gap-2 text-sm text-gold hover:gap-3 transition-all"
                >
                  {t("Ver todas las publicaciones", "View all insights")} <ArrowUpRight size={16} />
                </Link>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <article className="rounded-2xl border border-border/60 bg-card/70 p-8 md:p-10 hover:border-gold/55 transition">
                <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-gold">
                  <span>{latestPost.category[lang]}</span>
                  <span className="text-border">·</span>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground normal-case tracking-normal">
                    <Calendar size={14} className="text-gold" />
                    {formatPublicationDate(latestPost.publishedAt, lang)}
                  </span>
                </div>

                <div className="mt-5 grid lg:grid-cols-12 gap-8 items-end">
                  <div className="lg:col-span-8">
                    <h3 className="font-display text-2xl md:text-4xl text-cream leading-tight">
                      <Link
                        to="/publicaciones/$slug"
                        params={{ slug: latestPost.slug }}
                        className="hover:text-gold transition-colors"
                      >
                        {latestPost.title[lang]}
                      </Link>
                    </h3>
                    <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                      {latestPost.summary[lang]}
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                    {latestPost.pdfGuide && (
                      <a
                        href={latestPost.pdfGuide.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-xs font-medium text-gold hover:bg-gold/10 transition"
                      >
                        <FileDown size={15} /> {t("Guía PDF", "PDF Guide")}
                      </a>
                    )}
                    <Link
                      to="/publicaciones/$slug"
                      params={{ slug: latestPost.slug }}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-xs font-medium text-primary-foreground shadow-gold hover:opacity-95 transition"
                    >
                      {t("Leer artículo", "Read article")} <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-28">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-navy to-navy-deep p-12 md:p-16 shadow-elevated">
              <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
              <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
              <div className="relative grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <h3 className="font-display text-3xl md:text-5xl leading-tight text-cream">
                    {t("Evalúe la madurez regulatoria de su", "Assess the regulatory readiness of your")}{" "}
                    <span className="italic text-gradient-gold">{t("operación", "operation")}</span>.
                  </h3>
                  <p className="mt-5 text-muted-foreground max-w-md leading-relaxed">
                    {t(
                      "Conversemos sobre el estado actual de su organización y definamos una hoja de ruta concreta hacia la certificación o la inspección oficial.",
                      "Let us review the current status of your organization and define a clear technical roadmap toward certification or official inspection.",
                    )}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row md:flex-col gap-3 md:items-end">
                  <Link
                    to="/contacto"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-gold"
                  >
                    {t("Agende una reunión", "Book a meeting")} <ArrowUpRight size={18} />
                  </Link>
                  <a
                    href="mailto:slopez@qiacg.net"
                    className="inline-flex items-center justify-center rounded-full border border-foreground/25 px-7 py-3.5 text-sm text-foreground hover:border-gold hover:text-gold transition"
                  >
                    slopez@qiacg.net
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
