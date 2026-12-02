import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageContext";
import { buildPageHead } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/politica-de-privacidad")({
  head: () =>
    buildPageHead({
      title: "Política de Privacidad y Tratamiento de Datos · QiA Consulting Group",
      description:
        "Política de Tratamiento de Datos Personales de QIA CONSULTING GROUP SAS (QIACG SAS), NIT 902029355-8, en cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de 2013 en Colombia.",
      path: "/politica-de-privacidad",
    }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  const { t } = useLanguage();

  const sections = [
    {
      num: "01",
      title: t("Responsable del tratamiento y alcance", "Data Controller and scope"),
      paragraphs: [
        t(
          "QIA CONSULTING GROUP SAS, identificada con la sigla QIACG SAS y NIT 902029355-8, domiciliada en Bogotá D.C., Colombia, actúa como Responsable del Tratamiento de los datos personales recolectados a través del sitio web qiacg.net y de los canales corporativos de atención.",
          "QIA CONSULTING GROUP SAS, operating under the acronym QIACG SAS with Tax ID (NIT) 902029355-8 and domiciled in Bogota D.C., Colombia, acts as the Data Controller for personal data collected through qiacg.net and official corporate contact channels.",
        ),
        t(
          "Esta política aplica a toda la información personal suministrada voluntariamente por visitantes, clientes, prospectos, proveedores y aliados que interactúen con nuestro portal o soliciten servicios de consultoría sanitaria y sistemas de gestión.",
          "This policy applies to all personal information voluntarily submitted by visitors, clients, prospective clients, suppliers, and partners interacting with our website or requesting regulatory consulting and management system services.",
        ),
      ],
    },
    {
      num: "02",
      title: t("Marco normativo aplicable", "Applicable legal framework"),
      paragraphs: [
        t(
          "El tratamiento de datos personales se rige por el artículo 15 de la Constitución Política de Colombia, la Ley Estatutaria 1581 de 2012, el Decreto Reglamentario 1377 de 2013 compilado en el Decreto Único Reglamentario 1074 de 2015, y las demás disposiciones vigentes emitidas por la Superintendencia de Industria y Comercio (SIC).",
          "Personal data processing is governed by Article 15 of the Political Constitution of Colombia, Statutory Law 1581 of 2012, Regulatory Decree 1377 of 2013 compiled into Decree 1074 of 2015, and applicable guidance issued by the Superintendence of Industry and Commerce (SIC).",
        ),
      ],
    },
    {
      num: "03",
      title: t("Datos recolectados en este sitio", "Data collected on this website"),
      paragraphs: [
        t(
          "A través del formulario disponible en la sección Contacto se recolectan únicamente los datos suministrados directamente por el titular: nombre completo, empresa u organización, correo electrónico corporativo o personal, teléfono de contacto, asunto de consulta y el contenido del mensaje remitido, junto con la constancia expresa de autorización de tratamiento.",
          "Through the form available on our Contact page, we collect only the information submitted directly by the data subject: full name, company or organization, email address, phone number, inquiry subject, and message content, together with express consent to data processing.",
        ),
        t(
          "QIA CONSULTING GROUP SAS no solicita ni recolecta datos sensibles, información clínica de pacientes ni datos de menores de edad a través de qiacg.net.",
          "QIA CONSULTING GROUP SAS does not request or collect sensitive personal data, patient medical records, or information from minors through qiacg.net.",
        ),
      ],
    },
    {
      num: "04",
      title: t("Finalidades del tratamiento", "Purposes of processing"),
      paragraphs: [
        t(
          "Los datos recolectados se utilizan de forma exclusiva para atender solicitudes de información, programar sesiones de diagnóstico técnico, preparar propuestas comerciales y técnicas, sostener la comunicación derivada de una relación precontractual o contractual y dar cumplimiento a obligaciones legales y regulatorias en Colombia.",
          "Collected data is used exclusively to answer inquiries, schedule technical assessment sessions, prepare technical and commercial proposals, sustain pre-contractual or contractual communications, and fulfill legal and regulatory obligations in Colombia.",
        ),
        t(
          "QIA CONSULTING GROUP SAS no vende, alquila ni cede bases de datos personales a terceros con fines publicitarios. Cualquier encargo de tratamiento con proveedores de infraestructura tecnológica se sujeta a deberes estrictos de confidencialidad y seguridad.",
          "QIA CONSULTING GROUP SAS does not sell, rent, or transfer personal databases to third parties for advertising purposes. Any processing entrusted to technology infrastructure providers is subject to strict confidentiality and security obligations.",
        ),
      ],
    },
    {
      num: "05",
      title: t("Derechos de los titulares", "Data subject rights"),
      paragraphs: [
        t(
          "Conforme al artículo 8 de la Ley 1581 de 2012, todo titular tiene derecho a conocer, actualizar y rectificar sus datos personales frente a QIA CONSULTING GROUP SAS; solicitar prueba de la autorización otorgada; ser informado respecto del uso dado a sus datos; presentar quejas ante la Superintendencia de Industria y Comercio por infracciones a la ley; revocar la autorización y solicitar la supresión del dato cuando no exista un deber legal o contractual que imponga conservarlo; y acceder en forma gratuita a los datos personales que hayan sido objeto de tratamiento.",
          "Under Article 8 of Law 1581 of 2012, every data subject has the right to know, update, and rectify personal data held by QIA CONSULTING GROUP SAS; request proof of authorization granted; be informed about the use given to their data; file complaints before the Superintendence of Industry and Commerce for statutory breaches; revoke authorization and request deletion when no legal or contractual duty requires retention; and access processed personal data free of charge.",
        ),
      ],
    },
    {
      num: "06",
      title: t("Procedimiento para consultas y reclamos", "Procedure for inquiries and claims"),
      paragraphs: [
        t(
          "Para ejercer sus derechos de consulta, actualización, rectificación, supresión o revocatoria de autorización, el titular o su representante acreditado puede dirigir una comunicación al correo electrónico slopez@qiacg.net indicando su nombre completo, número de identificación, descripción precisa de la solicitud y correo de respuesta.",
          "To exercise rights of access, update, rectification, deletion, or revocation of consent, the data subject or authorized representative may write to slopez@qiacg.net specifying their full name, identification number, clear description of the request, and reply email address.",
        ),
        t(
          "Las consultas serán atendidas en un término máximo de diez (10) días hábiles contados a partir de la fecha de recibo; cuando no fuere posible responder dentro de dicho plazo, se informará al interesado los motivos de la demora y la nueva fecha de respuesta, que en ningún caso superará cinco (5) días hábiles adicionales. Los reclamos serán resueltos en un plazo máximo de quince (15) días hábiles, prorrogables hasta por ocho (8) días hábiles adicionales previa notificación al solicitante, conforme a los artículos 14 y 15 de la Ley 1581 de 2012.",
          "Inquiries will be answered within a maximum term of ten (10) business days from receipt; if it is not possible to respond within that period, the requester will be informed of the reasons and the new response date, never exceeding five (5) additional business days. Claims will be resolved within fifteen (15) business days, extendable by up to eight (8) additional business days upon prior notice, in accordance with Articles 14 and 15 of Law 1581 of 2012.",
        ),
      ],
    },
    {
      num: "07",
      title: t("Uso de cookies y almacenamiento local", "Cookies and local storage"),
      paragraphs: [
        t(
          "El portal qiacg.net no emplea cookies de rastreo publicitario ni redes de perfilamiento comercial. Únicamente utiliza almacenamiento local del navegador (localStorage) con fines estrictamente funcionales para conservar su preferencia de idioma (español o inglés) y registrar la aceptación del aviso informativo.",
          "The qiacg.net portal does not use advertising tracking cookies or commercial profiling networks. It exclusively uses browser local storage (localStorage) for strictly functional purposes: preserving your language selection (Spanish or English) and recording acceptance of the informational notice.",
        ),
      ],
    },
    {
      num: "08",
      title: t("Seguridad, confidencialidad y vigencia", "Security, confidentiality, and effective date"),
      paragraphs: [
        t(
          "QIA CONSULTING GROUP SAS adopta medidas técnicas, administrativas y organizativas razonables para proteger los datos personales contra acceso no autorizado, pérdida, alteración o uso indebido. Los datos se conservarán únicamente durante el tiempo necesario para cumplir las finalidades informadas y las obligaciones legales aplicables.",
          "QIA CONSULTING GROUP SAS implements reasonable technical, administrative, and organizational safeguards to protect personal data against unauthorized access, loss, alteration, or misuse. Personal data is retained only for as long as necessary to fulfill stated purposes and applicable statutory duties.",
        ),
        t(
          "La presente política entra en vigencia a partir del 1 de diciembre de 2026. Cualquier actualización sustancial será publicada oportunamente en esta misma dirección electrónica.",
          "This policy takes effect on December 1, 2026. Any material update will be published promptly at this same web address.",
        ),
      ],
    },
  ];

  return (
    <SiteLayout>
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-border/40">
        <div className="absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-5 animate-fade-up">
            {t("Cumplimiento legal · Ley 1581 de 2012", "Legal compliance · Colombian Law 1581 of 2012")}
          </p>
          <h1
            className="font-display text-4xl md:text-6xl leading-[1.08] text-cream max-w-4xl animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            {t("Política de Privacidad y", "Privacy Policy and")}{" "}
            <span className="italic text-gradient-gold">
              {t("Tratamiento de Datos Personales", "Personal Data Processing")}
            </span>
          </h1>
          <p
            className="mt-7 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            {t(
              "Lineamientos oficiales de QIA CONSULTING GROUP SAS (QIACG SAS) para la recolección, custodia y ejercicio de derechos sobre datos personales.",
              "Official guidelines of QIA CONSULTING GROUP SAS (QIACG SAS) governing the collection, custody, and exercise of rights regarding personal data.",
            )}
          </p>
        </div>
      </section>

      <section className="py-16 border-b border-border/40 bg-navy">
        <div className="container-x">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 rounded-2xl border border-gold/25 bg-navy-deep/70 p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-gold">
                {t("Razón social", "Legal entity")}
              </p>
              <p className="mt-2 text-sm text-cream font-medium">QIA CONSULTING GROUP SAS</p>
              <p className="text-xs text-muted-foreground mt-1">
                {t("Sigla: QIACG SAS", "Acronym: QIACG SAS")}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-gold">
                {t("Identificación tributaria", "Tax ID")}
              </p>
              <p className="mt-2 text-sm text-cream font-medium">NIT 902029355-8</p>
              <p className="text-xs text-muted-foreground mt-1">
                {t("Bogotá D.C., Colombia", "Bogota D.C., Colombia")}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-gold">
                {t("Canal de atención de datos", "Data privacy contact")}
              </p>
              <a
                href="mailto:slopez@qiacg.net"
                className="mt-2 block text-sm text-cream font-medium hover:text-gold transition-colors"
              >
                slopez@qiacg.net
              </a>
              <p className="text-xs text-muted-foreground mt-1">+57 315 696 1279</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-gold">
                {t("Vigencia", "Effective date")}
              </p>
              <p className="mt-2 text-sm text-cream font-medium">
                {t("1 de diciembre de 2026", "December 1, 2026")}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {t("Ley 1581/2012 · Decreto 1377/2013", "Law 1581/2012 · Decree 1377/2013")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x max-w-4xl space-y-12">
          {sections.map((section, idx) => (
            <Reveal key={section.num} delay={idx * 40}>
              <article className="rounded-2xl border border-border/60 bg-card/60 p-8 md:p-10">
                <p className="text-xs uppercase tracking-[0.25em] text-gold">{section.num}</p>
                <h2 className="mt-3 font-display text-2xl md:text-3xl text-cream">
                  {section.title}
                </h2>
                <div className="hairline w-16 my-5" />
                <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={100}>
            <div className="rounded-2xl border border-gold/30 bg-navy p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl text-cream">
                  {t("Solicitudes sobre datos personales", "Personal data requests")}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-xl">
                  {t(
                    "Si requiere ejercer sus derechos de consulta, rectificación o supresión, escríbanos a slopez@qiacg.net o utilice nuestro canal de contacto.",
                    "To exercise your rights of access, rectification, or deletion, write to slopez@qiacg.net or reach out through our contact channel.",
                  )}
                </p>
              </div>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-medium text-primary-foreground shadow-gold shrink-0"
              >
                {t("Ir a contacto", "Go to contact")} <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
