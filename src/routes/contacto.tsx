import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { Mail, MessageCircle, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/contacto")({
  head: () =>
    buildPageHead({
      title: "Contacto · QiA Consulting Group",
      description:
        "Agende una reunión o solicite un diagnóstico técnico con QiA Consulting Group en Colombia. Atención por correo electrónico y WhatsApp.",
      path: "/contacto",
    }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const params = new URLSearchParams();
    formData.forEach((value, key) => {
      if (typeof value === "string") {
        params.append(key, value);
      }
    });

    setSubmitting(true);
    setSent(false);
    setError(false);

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      form.reset();
      setSent(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-border/40">
        <div className="absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-5 animate-fade-up">
            {t("Contacto", "Contact")}
          </p>
          <h1
            className="font-display text-5xl md:text-7xl leading-[1.05] text-cream max-w-4xl animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            {t("Atención directa para las necesidades regulatorias de su", "Direct support for the regulatory needs of your")}{" "}
            <span className="italic text-gradient-gold">
              {t("organización", "organization")}
            </span>
            .
          </h1>
          <p
            className="mt-7 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            {t(
              "Escríbanos para agendar una reunión de diagnóstico, solicitar una propuesta técnico-económica o resolver consultas puntuales sobre INVIMA, ISO, automatización de procesos o Dirección Técnica Asistida.",
              "Write to schedule a technical assessment meeting, request a proposal, or resolve specific inquiries on INVIMA, ISO standards, process automation, or Assisted Technical Direction.",
            )}
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5 space-y-4">
            <ContactCard
              icon={Mail}
              label={t("Correo Electrónico", "Email")}
              value="slopez@qiacg.net"
              href="mailto:slopez@qiacg.net"
            />
            <ContactCard
              icon={MessageCircle}
              label="WhatsApp"
              value="+57 315 696 1279"
              href="https://wa.me/573156961279"
              hint={t("Atención directa con el equipo técnico", "Direct contact with our technical team")}
            />
            <ContactCard
              icon={MapPin}
              label={t("Ubicación", "Location")}
              value={t("Bogotá, Colombia", "Bogota, Colombia")}
            />
            <ContactCard
              icon={Clock}
              label={t("Horario", "Business hours")}
              value={t("Lun a Vie · 8:00 a.m. a 6:00 p.m.", "Mon to Fri · 8:00 a.m. to 6:00 p.m.")}
            />
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <form
              name="contacto"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="_honey"
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border/60 bg-card/70 p-8 md:p-10 space-y-5"
            >
              <h2 className="font-display text-2xl md:text-3xl text-cream">
                {t("Solicite una reunión", "Request a meeting")}
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                <Field name="nombre" label={t("Nombre completo", "Full name")} required />
                <Field name="empresa" label={t("Empresa", "Company")} />
                <Field
                  name="correo"
                  label={t("Correo electrónico", "Email address")}
                  type="email"
                  required
                />
                <Field name="telefono" label={t("Teléfono", "Phone number")} />
              </div>

              <SelectField
                name="asunto"
                label={t("Asunto", "Subject")}
                options={[
                  t("Consulta General", "General Inquiry"),
                  t("Certificación CCAA", "CCAA Certification"),
                  t("Recertificación CCAA", "CCAA Recertification"),
                  "ISO 9001 / 13485 / 27001 / 42001",
                  t("Dirección Técnica Asistida", "Assisted Technical Direction"),
                  t("Automatización de Procesos", "Process Automation"),
                  t("Otro", "Other"),
                ]}
              />

              <TextareaField name="mensaje" label={t("Mensaje", "Message")} required />

              <label className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground cursor-pointer pt-1">
                <input
                  type="checkbox"
                  name="autorizacion_datos"
                  value="si"
                  required
                  className="mt-0.5 h-4 w-4 rounded border-border bg-background accent-gold shrink-0 cursor-pointer"
                />
                <span>
                  {t(
                    "Autorizo de manera previa, expresa e informada a QIA CONSULTING GROUP SAS (NIT 902029355-8) para tratar mis datos personales con el fin de atender esta solicitud, conforme a la Ley 1581 de 2012 y a la ",
                    "I expressly authorize QIA CONSULTING GROUP SAS (Tax ID 902029355-8) to process my personal data for the purpose of answering this inquiry, in accordance with Colombian Law 1581 of 2012 and the ",
                  )}
                  <Link
                    to="/politica-de-privacidad"
                    className="text-gold underline underline-offset-4 hover:text-gold-soft"
                  >
                    {t("Política de Privacidad", "Privacy Policy")}
                  </Link>
                  . *
                </span>
              </label>

              <input type="hidden" name="form-name" value="contacto" />
              <input
                type="text"
                name="_honey"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-gold hover:-translate-y-0.5 transition disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
              >
                {submitting
                  ? t("Enviando...", "Sending...")
                  : t("Enviar mensaje", "Send message")}{" "}
                <ArrowUpRight size={16} />
              </button>

              {sent && (
                <p role="status" className="text-sm text-gold">
                  {t(
                    "Su mensaje fue enviado correctamente. Nuestro equipo responderá a la mayor brevedad.",
                    "Your message was sent successfully. Our team will reply promptly.",
                  )}
                </p>
              )}

              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {t(
                    "No fue posible enviar el formulario por un fallo de conexión. Puede intentarlo de nuevo o escribir directamente a slopez@qiacg.net.",
                    "We could not submit the form due to a connection issue. Please try again or email slopez@qiacg.net directly.",
                  )}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  hint,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  href?: string;
  hint?: string;
}) {
  const inner = (
    <div className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-card/60 p-6 hover:border-gold/60 transition">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-gold text-primary-foreground shrink-0">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
        <p className="mt-1 text-base text-cream font-medium">{value}</p>
        {hint && <p className="text-xs text-muted-foreground mt-1">{hint}</p>}
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {inner}
    </a>
  ) : (
    inner
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">
        {label}
        {required && " *"}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-cream outline-none focus:border-gold transition"
      />
    </label>
  );
}

function TextareaField({
  name,
  label,
  required,
}: {
  name: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">
        {label}
        {required && " *"}
      </span>
      <textarea
        name={name}
        required={required}
        rows={5}
        className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-cream outline-none focus:border-gold transition resize-none"
      />
    </label>
  );
}

function SelectField({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">
        {label}
      </span>
      <select
        name={name}
        className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-cream outline-none focus:border-gold transition"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
