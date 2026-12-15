import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageContext";
import { getPublicationBySlug, formatPublicationDate } from "@/data/publicaciones";
import { buildPageHead, SITE_URL, OG_IMAGE_URL } from "@/lib/seo";
import { ArrowLeft, ArrowUpRight, Calendar, Clock, FileDown } from "lucide-react";

export const Route = createFileRoute("/publicaciones/$slug")({
  head: ({ params }) => {
    const post = getPublicationBySlug(params.slug);
    if (!post) {
      return buildPageHead({
        title: "Publicación no encontrada · QiA Consulting Group",
        description: "La publicación solicitada no está disponible en qiacg.net.",
        path: `/publicaciones/${params.slug}`,
      });
    }

    const articleImage = post.coverImage
      ? `${SITE_URL}${post.coverImage.src}`
      : OG_IMAGE_URL;

    return buildPageHead({
      title: `${post.title.es} · QiA Consulting Group`,
      description: post.summary.es,
      path: `/publicaciones/${post.slug}`,
      ogType: "article",
      publishedTime: post.publishedAt,
      image: articleImage,
    });
  },
  component: PublicationDetailPage,
});

function PublicationDetailPage() {
  const { slug } = Route.useParams();
  const { lang, t } = useLanguage();
  const post = getPublicationBySlug(slug);

  if (!post) {
    return (
      <SiteLayout>
        <section className="py-32">
          <div className="container-x max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-gold">
              {t("Publicaciones", "Insights")}
            </p>
            <h1 className="mt-4 font-display text-4xl text-cream">
              {t("Publicación no encontrada", "Publication not found")}
            </h1>
            <p className="mt-4 text-muted-foreground">
              {t(
                "El artículo solicitado no se encuentra disponible. Puede consultar el índice completo de publicaciones técnicas.",
                "The requested article is not available. You can review the complete index of technical publications.",
              )}
            </p>
            <Link
              to="/publicaciones"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-medium text-primary-foreground shadow-gold"
            >
              <ArrowLeft size={16} /> {t("Volver a publicaciones", "Back to insights")}
            </Link>
          </div>
        </section>
      </SiteLayout>
    );
  }

  const articleImageUrl = post.coverImage
    ? `${SITE_URL}${post.coverImage.src}`
    : OG_IMAGE_URL;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title.es,
    alternativeHeadline: post.title.en,
    description: post.summary.es,
    image: articleImageUrl,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: lang === "en" ? "en" : "es-CO",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/publicaciones/${post.slug}`,
    },
    author: {
      "@type": "Person",
      name: post.author.name,
      url: post.author.linkedin,
    },
    publisher: {
      "@type": "Organization",
      name: "QIA CONSULTING GROUP SAS",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: OG_IMAGE_URL,
      },
    },
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <header className="relative pt-32 pb-16 overflow-hidden border-b border-border/40">
          <div className="absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-3xl" />
          <div className="container-x max-w-4xl relative">
            <Link
              to="/publicaciones"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-soft transition-colors"
            >
              <ArrowLeft size={14} /> {t("Todas las publicaciones", "All insights")}
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-gold">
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

            <h1 className="mt-5 font-display text-4xl md:text-6xl leading-[1.08] text-cream animate-fade-up">
              {post.title[lang]}
            </h1>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed animate-fade-up">
              {post.summary[lang]}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border/40">
              <div className="text-sm">
                <a
                  href={post.author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream font-medium hover:text-gold transition-colors"
                >
                  {post.author.name}
                </a>
                <p className="text-xs text-muted-foreground mt-0.5">{post.author.role[lang]}</p>
              </div>

              <div className="flex flex-wrap gap-2">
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
          </div>
        </header>

        <section className="py-16 md:py-20">
          <div className="container-x max-w-3xl">
            {post.coverImage && (
              <figure className="mb-12 overflow-hidden rounded-2xl border border-border/60 bg-card/60 shadow-elevated">
                <img
                  src={post.coverImage.src}
                  alt={post.coverImage.alt[lang]}
                  loading="eager"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </figure>
            )}

            <div className="space-y-6 text-base md:text-lg text-foreground/85 leading-[1.85]">
              {post.sections
                ? post.sections[lang].map((section, sIdx) => (
                    <div key={sIdx} className="space-y-6">
                      {section.heading && (
                        <h2 className="font-display text-2xl md:text-3xl text-cream leading-snug pt-4">
                          {section.heading}
                        </h2>
                      )}
                      {section.subheading && (
                        <h3 className="font-display text-xl md:text-2xl text-gold-soft leading-snug pt-2">
                          {section.subheading}
                        </h3>
                      )}
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  ))
                : post.paragraphs[lang].map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
            </div>

            {post.diagramImage && (
              <Reveal delay={80} className="mt-14">
                <div className="rounded-2xl border border-gold/35 bg-navy p-6 md:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-gold">
                        {t("Diagrama técnico", "Technical diagram")}
                      </p>
                      <h2 className="mt-2 font-display text-2xl text-cream">
                        {post.diagramImage.title[lang]}
                      </h2>
                      <p className="mt-2 text-sm text-muted-foreground max-w-xl">
                        {post.diagramImage.description[lang]}
                      </p>
                    </div>
                    <a
                      href={post.diagramImage.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={post.diagramImage.downloadFilename ?? "diagrama-tecnico-qia.png"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-gold hover:opacity-95 transition shrink-0"
                    >
                      <FileDown size={16} />
                      {post.diagramImage.downloadLabel[lang]}
                    </a>
                  </div>
                  <figure className="overflow-hidden rounded-xl border border-border/60 bg-navy-deep/80">
                    <a
                      href={post.diagramImage.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <img
                        src={post.diagramImage.src}
                        alt={post.diagramImage.alt[lang]}
                        loading="lazy"
                        className="w-full h-auto"
                      />
                    </a>
                  </figure>
                </div>
              </Reveal>
            )}

            {post.pdfGuide && (
              <Reveal delay={80} className="mt-14">
                <div className="rounded-2xl border border-gold/35 bg-navy p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-gold">
                      {t("Material descargable", "Downloadable resource")}
                    </p>
                    <h2 className="mt-2 font-display text-2xl text-cream">
                      {post.pdfGuide.title
                        ? post.pdfGuide.title[lang]
                        : t(
                            "Guía visual de inspección CCAA",
                            "CCAA inspection visual guide",
                          )}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {post.pdfGuide.description
                        ? post.pdfGuide.description[lang]
                        : t(
                            "Consulte o descargue la síntesis ejecutiva de seis láminas en formato PDF para compartir con su equipo técnico.",
                            "Read or download the six-slide executive PDF synthesis to share with your technical team.",
                          )}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <a
                      href={post.pdfGuide.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={post.pdfGuide.downloadFilename ?? "guia-visual-qia.pdf"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-medium text-primary-foreground shadow-gold hover:opacity-95 transition"
                    >
                      <FileDown size={16} />
                      {post.pdfGuide.label[lang]}
                    </a>
                    {post.linkedinPostUrl && (
                      <a
                        href={post.linkedinPostUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-xs text-gold hover:text-gold-soft transition-colors pt-1"
                      >
                        {t("Ver publicación original en LinkedIn", "View original LinkedIn post")}{" "}
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            )}

            <Reveal delay={120} className="mt-12">
              <div className="rounded-3xl border border-border/70 bg-gradient-to-br from-navy to-navy-deep p-10 md:p-12 shadow-elevated">
                <p className="text-xs uppercase tracking-[0.22em] text-gold">
                  {t("Diagnóstico técnico", "Technical assessment")}
                </p>
                <h2 className="mt-3 font-display text-3xl text-cream leading-tight">
                  {post.cta
                    ? post.cta.heading[lang]
                    : t(
                        "Evalúe su preparación real antes de la visita del INVIMA.",
                        "Assess your real readiness ahead of the INVIMA inspection.",
                      )}
                </h2>
                <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl">
                  {post.cta
                    ? post.cta.body[lang]
                    : t(
                        "Si su empresa prepara una certificación inicial, una recertificación CCAA o requiere estructurar su Dirección Técnica Asistida, conversemos sobre el estado actual de su operación.",
                        "If your company is preparing for initial certification, CCAA recertification, or needs to structure Assisted Technical Direction, let us review the current status of your operation.",
                      )}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to="/contacto"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-gold"
                  >
                    {t("Agendar diagnóstico técnico", "Book technical assessment")}{" "}
                    <ArrowUpRight size={16} />
                  </Link>
                  <Link
                    to="/servicios"
                    hash="sdta"
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/25 px-6 py-3.5 text-sm text-foreground hover:border-gold hover:text-gold transition"
                  >
                    {t("Conocer el modelo SDTA", "Explore the SDTA model")}
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}
