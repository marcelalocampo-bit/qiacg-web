import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageContext";
import { PUBLICACIONES, formatPublicationDate } from "@/data/publicaciones";
import { buildPageHead } from "@/lib/seo";
import { ArrowUpRight, FileDown, Calendar, Clock } from "lucide-react";

export const Route = createFileRoute("/publicaciones/")({
  head: () =>
    buildPageHead({
      title: "Publicaciones Técnicas · QiA Consulting Group",
      description:
        "Análisis técnico y criterio operativo sobre inspecciones CCAA del INVIMA, tecnovigilancia, sistemas de gestión ISO 13485 e ISO/IEC 42001 y Dirección Técnica Asistida.",
      path: "/publicaciones",
    }),
  component: PublicationsIndexPage,
});

function PublicationsIndexPage() {
  const { lang, t } = useLanguage();

  return (
    <SiteLayout>
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-border/40">
        <div className="absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-5 animate-fade-up">
            {t("Publicaciones · Criterio Técnico", "Insights · Technical Criteria")}
          </p>
          <h1
            className="font-display text-5xl md:text-7xl leading-[1.05] text-cream max-w-4xl animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            {t("Análisis regulatorio desde la", "Regulatory analysis from")}{" "}
            <span className="italic text-gradient-gold">
              {t("operación real", "real operations")}
            </span>
            .
          </h1>
          <p
            className="mt-7 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            {t(
              "Notas técnicas y guías descargables sobre inspecciones INVIMA, sistemas de gestión ISO y disciplina operativa para empresas de dispositivos médicos y software de salud en Colombia.",
              "Technical notes and downloadable guides covering INVIMA inspections, ISO management systems, and operational discipline for medical device and health software companies in Colombia.",
            )}
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x space-y-8">
          {PUBLICACIONES.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 80}>
              <article className="group rounded-2xl border border-border/60 bg-card/70 p-8 md:p-12 hover:border-gold/60 transition-all">
                <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-gold">
                  <span>{post.category[lang]}</span>
                  <span className="text-border">·</span>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground normal-case tracking-normal">
                    <Calendar size={14} className="text-gold" />
                    {formatPublicationDate(post.publishedAt, lang)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground normal-case tracking-normal">
                    <Clock size={14} className="text-gold" />
                    {post.readingTime[lang]}
                  </span>
                </div>

                <div className={post.coverImage ? "mt-5 grid md:grid-cols-12 gap-8 items-start" : ""}>
                  <div className={post.coverImage ? "md:col-span-8" : ""}>
                    <h2 className={`${post.coverImage ? "" : "mt-5 "}font-display text-3xl md:text-4xl text-cream leading-tight max-w-3xl`}>
                      <Link
                        to="/publicaciones/$slug"
                        params={{ slug: post.slug }}
                        className="hover:text-gold transition-colors"
                      >
                        {post.title[lang]}
                      </Link>
                    </h2>

                    <p className="mt-5 text-base text-muted-foreground leading-relaxed max-w-3xl">
                      {post.summary[lang]}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {post.normativeRefs.map((ref) => (
                        <span
                          key={ref}
                          className="rounded-full border border-gold/25 bg-navy-deep/60 px-3.5 py-1 text-xs text-gold-soft"
                        >
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>

                  {post.coverImage && (
                    <Link
                      to="/publicaciones/$slug"
                      params={{ slug: post.slug }}
                      className="md:col-span-4 block overflow-hidden rounded-xl border border-border/60 bg-navy-deep/60"
                    >
                      <img
                        src={post.coverImage.src}
                        alt={post.coverImage.alt[lang]}
                        loading="lazy"
                        className="w-full h-auto object-cover aspect-[4/3] group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </Link>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-border/50 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-muted-foreground">
                    <span className="text-cream font-medium">{post.author.name}</span>
                    <span className="mx-2 text-border">·</span>
                    <span>{post.author.role[lang]}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    {post.pdfGuide && (
                      <a
                        href={post.pdfGuide.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-xs font-medium text-gold hover:bg-gold/10 transition"
                      >
                        <FileDown size={15} />
                        {t("Guía PDF", "PDF Guide")}
                      </a>
                    )}
                    <Link
                      to="/publicaciones/$slug"
                      params={{ slug: post.slug }}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-xs font-medium text-primary-foreground shadow-gold hover:opacity-95 transition"
                    >
                      {t("Leer artículo completo", "Read full article")}{" "}
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-navy to-navy-deep p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-elevated">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] text-gold">
                  {t("Publicación semanal en LinkedIn", "Weekly LinkedIn briefing")}
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-4xl text-cream leading-tight">
                  {t(
                    "Siga nuestras actualizaciones técnicas cada martes.",
                    "Follow our technical briefings every Tuesday.",
                  )}
                </h2>
                <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {t(
                    "Cada semana publicamos criterio regulatorio aplicable a inspecciones INVIMA, vigilancia posmercado y sistemas ISO 13485 e ISO/IEC 42001.",
                    "Every week we publish actionable regulatory analysis covering INVIMA inspections, post-market surveillance, and ISO 13485 and ISO/IEC 42001 systems.",
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="https://www.linkedin.com/company/qia-consulting-group/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-3 text-sm font-medium text-gold hover:bg-gold/10 transition"
                >
                  {t("Seguir en LinkedIn", "Follow on LinkedIn")} <ArrowUpRight size={16} />
                </a>
                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-medium text-primary-foreground shadow-gold"
                >
                  {t("Agendar diagnóstico", "Book assessment")} <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
