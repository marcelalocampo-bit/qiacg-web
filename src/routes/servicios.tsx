import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight, CheckCircle2, Layers, ShieldAlert, ClipboardCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/servicios")({
  head: () =>
    buildPageHead({
      title: "Servicios · QiA Consulting Group",
      description:
        "Arquitectura de procesos y transformación digital regulatoria, consultoría INVIMA (DM, EB, RDIV, SaMD, CCAA, CCS y UDI), normas ISO 9001, 13485, 27001 y 42001, y Dirección Técnica Asistida (SDTA).",
      path: "/servicios",
    }),
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useLanguage();

  const mainServices = [
    {
      id: "arquitectura",
      tag: "01",
      title: t(
        "Arquitectura de Procesos y Transformación Digital Regulatoria",
        "Process Architecture and Regulatory Digital Transformation",
      ),
      desc: t(
        "Rediseñamos flujos de calidad y asuntos regulatorios para sustituir registros dispersos por operación digital trazable. Identificamos cada bottleneck operativo y automatizamos procesos críticos como tecnovigilancia, control de cambios, evaluación de proveedores y soporte técnico.",
        "We redesign quality and regulatory workflows to replace scattered paperwork with traceable digital operations. We identify operational bottlenecks and automate critical workflows including technovigilance, change control, supplier qualification, and technical support.",
      ),
      bullets: [
        t("Diagnóstico y rediseño de flujos operativos", "Operational workflow diagnosis and redesign"),
        t("Automatización con RPA e Inteligencia Artificial", "Automation with RPA and Artificial Intelligence"),
        t("Trazabilidad digital lista para inspección", "Audit-ready digital traceability"),
        t("Reducción de carga administrativa del equipo técnico", "Reduced administrative load on technical teams"),
      ],
    },
    {
      id: "invima",
      tag: "02",
      title: t("Consultoría Regulatoria INVIMA", "INVIMA Regulatory Consulting"),
      desc: t(
        "Gestionamos trámites y habilitaciones sanitarias ante el INVIMA en Colombia para dispositivos médicos (DM), equipos biomédicos (EB), reactivos de diagnóstico in vitro (RDIV) y software médico (SaMD), asegurando rigor técnico desde la estrategia inicial hasta la radicación y seguimiento.",
        "We manage sanitary filings and facility certifications before INVIMA in Colombia for medical devices (DM), biomedical equipment (EB), in vitro diagnostics (IVD), and software as a medical device (SaMD), ensuring technical rigor from initial strategy through filing and follow-up.",
      ),
      bullets: [
        t(
          "Certificación y recertificación CCAA para DM/EB (Res. 4002/2007) y RDIV (Dec. 3770/2004 y Res. 132/2006)",
          "CCAA certification and recertification for DM/EB (Res. 4002/2007) and IVD (Dec. 3770/2004 & Res. 132/2006)",
        ),
        t(
          "Concepto de Condiciones Sanitarias (CCS) para fabricantes (Decreto 4725 de 2005)",
          "Sanitary Conditions certification (CCS) for manufacturers (Decree 4725 of 2005)",
        ),
        t(
          "Registros sanitarios, permisos de comercialización y modificaciones técnicas y legales",
          "Sanitary registrations, marketing authorizations, and technical or legal amendments",
        ),
        t(
          "Registro de estándar semántico y código UDI (Resolución 1405 de 2022)",
          "Semantic standard and UDI code registration (Resolution 1405 of 2022)",
        ),
      ],
    },
    {
      id: "iso",
      tag: "03",
      title: t("Sistemas de Gestión de Calidad y Normas ISO", "Quality and ISO Management Systems"),
      desc: t(
        "Diseñamos, implementamos, auditamos y mantenemos sistemas de gestión enfocados en la operación real de organizaciones de salud, dispositivos médicos, tecnología y manufactura, con acompañamiento completo ante entes certificadores.",
        "We design, implement, audit, and maintain management systems grounded in real daily operations across healthcare, medical devices, technology, and manufacturing, with full support during certification audits.",
      ),
      bullets: [
        t(
          "ISO 13485 (dispositivos médicos) articulada con gestión de riesgos ISO 14971",
          "ISO 13485 (medical devices) integrated with ISO 14971 risk management",
        ),
        t(
          "ISO/IEC 42001:2023 (Sistemas de Gestión de Inteligencia Artificial)",
          "ISO/IEC 42001:2023 (Artificial Intelligence Management Systems)",
        ),
        t(
          "ISO 9001 (gestión de calidad) e ISO/IEC 27001 (seguridad de la información)",
          "ISO 9001 (quality management) and ISO/IEC 27001 (information security)",
        ),
        t(
          "Auditorías internas bajo ISO 19011 y simulación previa a visita certificadora",
          "Internal audits under ISO 19011 and pre-certification mock audits",
        ),
      ],
    },
  ];

  const sdtaModules = [
    {
      code: "01",
      title: t("Programa de Capacitaciones", "Training Program"),
      desc: t(
        "Planeación anual, formación técnica del personal operativo y evaluación documentada de eficacia por rol.",
        "Annual scheduling, technical staff training, and documented role-based competence evaluation.",
      ),
    },
    {
      code: "02",
      title: t("Autoinspecciones y Gestión CAPA", "Self-Inspections & CAPA Management"),
      desc: t(
        "Ejecución periódica de protocolos CCAA, análisis de root cause y verificación de cierre de acciones correctivas.",
        "Scheduled execution of CCAA protocols, root cause analysis, and verified closure of corrective actions.",
      ),
    },
    {
      code: "03",
      title: t("Vigilancia Posmercado y Tecnovigilancia", "Post-Market Surveillance & Technovigilance"),
      desc: t(
        "Monitoreo mensual de alertas FDA e INVIMA, actas en cero firmadas, gestión FOREIA y simulacro anual de retiro.",
        "Monthly FDA and INVIMA alert monitoring, signed zero-alert logs, FOREIA reporting, and annual mock recalls.",
      ),
    },
    {
      code: "04",
      title: t("Gestión de PQRS", "Complaints & PQRS Management"),
      desc: t(
        "Registro estructurado de quejas y reclamos técnicos, investigación documentada e indicadores mensuales de tendencia.",
        "Structured logging of technical complaints, documented investigation, and monthly trend metrics.",
      ),
    },
  ];

  const platforms = [
    {
      icon: Layers,
      name: "QiA CRM & Gestión",
      subtitle: t("Control operativo, formación y auditorías", "Operational control, training & audits"),
      desc: t(
        "Centraliza cronogramas Gantt de proyectos regulatorios, repositorio de capacitación técnica con reportes de cumplimiento por empresa y programas anuales de auditoría interna bajo ISO 19011.",
        "Centralizes Gantt timelines for regulatory projects, technical training modules with company compliance reports, and annual internal audit programs under ISO 19011.",
      ),
    },
    {
      icon: ClipboardCheck,
      name: "QiA Autoinspecciones y CAPA",
      subtitle: t("9 protocolos CCAA + Asistente IA", "9 CCAA protocols + AI Assistant"),
      desc: t(
        "Opera nueve listas maestras de verificación CCAA por sede, genera informes automáticos en formato Word y gestiona planes CAPA con Asistente IA para análisis de causa raíz y seguimiento de eficacia.",
        "Runs nine master CCAA verification checklists by site, generates automated Word audit reports, and manages CAPA workflows with an AI Assistant for root cause analysis and effectiveness verification.",
      ),
    },
    {
      icon: ShieldAlert,
      name: "QiA Postmercado",
      subtitle: t("RPA FDA/INVIMA, FOREIA y retiros en 6 fases", "FDA/INVIMA RPA, FOREIA & 6-stage recalls"),
      desc: t(
        "Ejecuta monitoreo RPA sobre alertas FDA e INVIMA, custodia actas en cero firmadas digitalmente, controla plazos FOREIA (72 horas y consolidado trimestral) y documenta simulacros de retiro en seis fases.",
        "Executes RPA monitoring across FDA and INVIMA alerts, archives digitally signed zero-alert records, tracks FOREIA deadlines (72-hour and quarterly), and documents six-stage recall drills.",
      ),
    },
  ];

  return (
    <SiteLayout>
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-border/40">
        <div className="absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-5 animate-fade-up">
            {t("Servicios", "Services")}
          </p>
          <h1
            className="font-display text-5xl md:text-7xl leading-[1.05] text-cream max-w-4xl animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            {t("Soluciones técnicas en", "Technical solutions in")}{" "}
            <span className="italic text-gradient-gold">{t("cumplimiento", "compliance")}</span>{" "}
            {t("y eficiencia operativa.", "and operational efficiency.")}
          </h1>
          <p
            className="mt-7 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            {t(
              "Cuatro líneas especializadas diseñadas para sostener la operación sanitaria y la madurez de gestión de su organización en Colombia.",
              "Four specialized practice lines built to sustain sanitary operations and management system maturity for your organization in Colombia.",
            )}
          </p>

          <nav
            aria-label={t("Acceso rápido a servicios", "Service quick navigation")}
            className="mt-10 flex flex-wrap gap-3 animate-fade-up"
            style={{ animationDelay: "260ms" }}
          >
            {[
              { href: "#arquitectura", label: t("01 · Arquitectura y Digitalización", "01 · Architecture & Digital") },
              { href: "#invima", label: t("02 · Consultoría INVIMA", "02 · INVIMA Regulatory") },
              { href: "#iso", label: t("03 · Normas ISO e IA", "03 · ISO & AI Standards") },
              { href: "#sdta", label: t("04 · Dirección Técnica (SDTA)", "04 · Assisted Technical Direction") },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-border/70 bg-card/60 px-4 py-2 text-xs text-foreground/85 hover:border-gold/60 hover:text-gold transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x space-y-8">
          {mainServices.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <article
                id={s.id}
                className="scroll-mt-24 group relative grid lg:grid-cols-12 gap-8 rounded-2xl border border-border/60 bg-card/70 p-8 md:p-12 hover:border-gold/60 transition-all"
              >
                <div className="lg:col-span-2">
                  <p className="text-xs uppercase tracking-[0.25em] text-gold">{s.tag}</p>
                </div>
                <div className="lg:col-span-5">
                  <h2 className="font-display text-2xl md:text-3xl text-cream leading-tight">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
                <div className="lg:col-span-5 space-y-3">
                  {s.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <CheckCircle2 size={16} className="text-gold mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                  <div className="pt-3">
                    <Link
                      to="/contacto"
                      className="inline-flex items-center gap-1.5 text-sm text-gold hover:gap-2.5 transition-all"
                    >
                      {t("Solicitar diagnóstico técnico", "Request technical assessment")}{" "}
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* 04 · SDTA + 3 PROPRIETARY PLATFORMS */}
          <Reveal delay={180}>
            <article
              id="sdta"
              className="scroll-mt-24 rounded-2xl border border-gold/35 bg-card/80 p-8 md:p-12 space-y-10"
            >
              <div className="grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-2">
                  <p className="text-xs uppercase tracking-[0.25em] text-gold">04</p>
                </div>
                <div className="lg:col-span-10">
                  <h2 className="font-display text-2xl md:text-4xl text-cream leading-tight">
                    {t(
                      "Sistema de Dirección Técnica Asistida (SDTA)",
                      "Assisted Technical Direction System (SDTA)",
                    )}
                  </h2>
                  <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
                    {t(
                      "Modelo modular en el que QiA ejecuta y documenta de forma periódica las actividades regulatorias exigidas por el INVIMA para empresas importadoras y comercializadoras, asegurando evidencia fechada y audit readiness continuo sin sobrecargar a su equipo interno.",
                      "Modular model in which QiA periodically executes and documents regulatory activities required by INVIMA for importing and distributing companies, ensuring dated evidence and continuous audit readiness without overloading your internal team.",
                    )}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {sdtaModules.map((mod) => (
                  <div
                    key={mod.code}
                    className="rounded-xl border border-border/60 bg-navy-deep/70 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-gold">{mod.code}</p>
                      <h3 className="mt-3 font-display text-lg text-cream">{mod.title}</h3>
                      <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                        {mod.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-border/50">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold">
                      {t("Ecosistema tecnológico propio", "Proprietary technology ecosystem")}
                    </p>
                    <h3 className="mt-2 font-display text-2xl md:text-3xl text-cream">
                      {t(
                        "Tres plataformas en operación que respaldan cada entrega.",
                        "Three live platforms backing every deliverable.",
                      )}
                    </h3>
                  </div>
                  <Link
                    to="/contacto"
                    className="inline-flex items-center gap-1.5 text-sm text-gold hover:gap-2.5 transition-all shrink-0"
                  >
                    {t("Solicitar demostración técnica", "Request technical walkthrough")}{" "}
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-5">
                  {platforms.map((plat) => (
                    <div
                      key={plat.name}
                      className="rounded-xl border border-gold/25 bg-navy/85 p-6 hover:border-gold/55 transition"
                    >
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-gold text-primary-foreground shadow-gold">
                        <plat.icon size={19} />
                      </div>
                      <h4 className="mt-4 font-display text-xl text-cream">{plat.name}</h4>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gold-soft">
                        {plat.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {plat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-navy to-navy-deep p-12 md:p-16 text-center shadow-elevated">
              <h3 className="font-display text-3xl md:text-5xl text-cream max-w-2xl mx-auto leading-tight">
                {t("Defina el alcance técnico que requiere su", "Define the technical scope your")}{" "}
                <span className="italic text-gradient-gold">
                  {t("organización", "organization needs")}
                </span>
                .
              </h3>
              <p className="mt-5 text-muted-foreground max-w-xl mx-auto leading-relaxed">
                {t(
                  "Solicite una sesión de diagnóstico inicial para evaluar brechas reales, prioridades normativas y tiempos de ejecución.",
                  "Request an initial technical assessment to identify actual gaps, regulatory priorities, and realistic timelines.",
                )}
              </p>
              <Link
                to="/contacto"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-gold"
              >
                {t("Agende su diagnóstico", "Book your assessment")} <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
