import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { LanguageProvider, useOptionalLanguage } from "@/components/LanguageContext";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const SITE_URL = "https://qiacg.net";
const LOGO_URL = `${SITE_URL}/qia-logo.png`;
const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

const KNOWS_ABOUT = [
  "Regulación sanitaria INVIMA",
  "Certificación CCAA",
  "Certificación CCS",
  "Dispositivos Médicos",
  "Equipos Biomédicos",
  "Reactivos de Diagnóstico In Vitro",
  "Software como Dispositivo Médico (SaMD)",
  "Tecnovigilancia",
  "Código UDI",
  "ISO 9001",
  "ISO 13485",
  "ISO/IEC 27001",
  "ISO/IEC 42001",
  "Dirección Técnica Asistida",
];

const SCHEMA_GRAPH_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "QiA Consulting Group",
      legalName: "QIA CONSULTING GROUP SAS",
      alternateName: ["QIACG SAS", "QIA CONSULTING GROUP SAS"],
      taxID: "902029355-8",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
        width: 440,
        height: 226,
      },
      image: OG_IMAGE_URL,
      email: "slopez@qiacg.net",
      telephone: "+57 315 696 1279",
      sameAs: ["https://www.linkedin.com/company/qia-consulting-group/"],
      founder: {
        "@type": "Person",
        name: "Sady Marcela López Ocampo",
        jobTitle: "Fundadora y CEO",
        sameAs: "https://www.linkedin.com/in/sady-marcela-lopez-ocampo-609bb5181/",
      },
      knowsAbout: KNOWS_ABOUT,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#professional-service`,
      name: "QiA Consulting Group",
      legalName: "QIA CONSULTING GROUP SAS",
      alternateName: ["QIACG SAS", "QIA CONSULTING GROUP SAS"],
      taxID: "902029355-8",
      url: `${SITE_URL}/`,
      logo: LOGO_URL,
      image: OG_IMAGE_URL,
      description:
        "Consultoría especializada en regulación sanitaria INVIMA, certificación CCAA y CCS, registros sanitarios de dispositivos médicos y software médico SaMD, tecnovigilancia, sistemas de gestión ISO 9001, ISO 13485, ISO/IEC 27001 e ISO/IEC 42001 y Dirección Técnica Asistida en Colombia.",
      telephone: "+57 315 696 1279",
      email: "slopez@qiacg.net",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bogotá",
        addressRegion: "Bogotá D.C.",
        postalCode: "111311",
        addressCountry: "CO",
      },
      areaServed: {
        "@type": "Country",
        name: "Colombia",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
      ],
      sameAs: ["https://www.linkedin.com/company/qia-consulting-group/"],
      founder: {
        "@type": "Person",
        name: "Sady Marcela López Ocampo",
        jobTitle: "Fundadora y CEO",
        sameAs: "https://www.linkedin.com/in/sady-marcela-lopez-ocampo-609bb5181/",
      },
      knowsAbout: KNOWS_ABOUT,
      parentOrganization: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

function NotFoundComponent() {
  const { t } = useOptionalLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center rounded-2xl border border-gold/25 bg-card/70 p-10">
        <p className="text-xs uppercase tracking-[0.25em] text-gold">QiA Consulting Group</p>
        <h1 className="mt-4 font-display text-7xl font-bold text-gold">404</h1>
        <h2 className="mt-4 font-display text-2xl text-cream">
          {t("Página no encontrada", "Page not found")}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          {t(
            "La dirección solicitada no existe o fue trasladada dentro de nuestro sitio.",
            "The requested page does not exist or has been moved within our site.",
          )}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-gold px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-gold transition hover:opacity-95"
          >
            {t("Volver al inicio", "Go home")}
          </Link>
          <Link
            to="/contacto"
            className="inline-flex items-center justify-center rounded-full border border-foreground/25 px-6 py-2.5 text-sm font-medium text-foreground transition hover:border-gold hover:text-gold"
          >
            {t("Contacto", "Contact")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const { t } = useOptionalLanguage();

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center rounded-2xl border border-gold/25 bg-card/70 p-10">
        <p className="text-xs uppercase tracking-[0.25em] text-gold">QiA Consulting Group</p>
        <h1 className="mt-4 font-display text-2xl text-cream">
          {t("No fue posible cargar esta página", "This page could not be loaded")}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          {t(
            "Ocurrió un inconveniente temporal al cargar el contenido. Puede intentar de nuevo o regresar al inicio.",
            "A temporary issue occurred while loading this content. You can try again or return to the home page.",
          )}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-gradient-gold px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-gold transition hover:opacity-95"
          >
            {t("Intentar de nuevo", "Try again")}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-foreground/25 px-6 py-2.5 text-sm font-medium text-foreground transition hover:border-gold hover:text-gold"
          >
            {t("Volver al inicio", "Go home")}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "QiA Consulting Group · Regulación Sanitaria INVIMA, ISO y Dirección Técnica Asistida",
      },
      {
        name: "description",
        content:
          "Consultoría especializada en regulación sanitaria INVIMA, certificación CCAA y CCS, normas ISO 9001, 13485, 27001 y 42001 y Dirección Técnica Asistida en Colombia.",
      },
      { name: "author", content: "QIA CONSULTING GROUP SAS" },
      { property: "og:site_name", content: "QiA Consulting Group" },
      { property: "og:locale", content: "es_CO" },
      { property: "og:type", content: "website" },
      {
        property: "og:title",
        content: "QiA Consulting Group · Regulación Sanitaria INVIMA, ISO y Dirección Técnica Asistida",
      },
      {
        property: "og:description",
        content:
          "Consultoría especializada en regulación sanitaria INVIMA, certificación CCAA y CCS, normas ISO 9001, 13485, 27001 y 42001 y Dirección Técnica Asistida en Colombia.",
      },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "QiA Consulting Group · Regulación Sanitaria INVIMA, ISO y Dirección Técnica Asistida",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "QiA Consulting Group · Regulación Sanitaria INVIMA, ISO y Dirección Técnica Asistida",
      },
      {
        name: "twitter:description",
        content:
          "Consultoría especializada en regulación sanitaria INVIMA, certificación CCAA y CCS, normas ISO 9001, 13485, 27001 y 42001 y Dirección Técnica Asistida en Colombia.",
      },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className="dark">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_GRAPH_JSON_LD) }}
        />
      </head>
      <body className="dark">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <LanguageProvider><Outlet /></LanguageProvider> breaks all child routes. */}
      <LanguageProvider>
        <Outlet />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
