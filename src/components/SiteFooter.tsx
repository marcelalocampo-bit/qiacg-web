import { Link } from "@tanstack/react-router";
import logo from "@/assets/qia-logo.png";
import { Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="mt-32 border-t border-border/60 bg-navy">
      <div className="container-x py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <img src={logo} alt="QiA Consulting Group" className="h-12 w-auto" />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            {t(
              "Consultoría especializada en regulación sanitaria INVIMA, certificación CCAA y CCS, sistemas de gestión ISO y Dirección Técnica Asistida para el sector salud en Colombia.",
              "Specialized consulting in INVIMA sanitary regulation, CCAA and CCS certification, ISO management systems, and Assisted Technical Direction for the healthcare sector in Colombia.",
            )}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.linkedin.com/company/qia-consulting-group/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("LinkedIn de QiA Consulting Group", "QiA Consulting Group on LinkedIn")}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-navy-deep/60 px-4 py-2 text-xs font-medium text-foreground/85 hover:border-gold/60 hover:text-gold transition"
            >
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="currentColor"
                aria-hidden="true"
                className="text-gold"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span>LinkedIn · QiA Consulting Group</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-base text-gold mb-4">{t("Navegación", "Navigation")}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-gold transition-colors">
                {t("Inicio", "Home")}
              </Link>
            </li>
            <li>
              <Link to="/sobre-nosotros" className="hover:text-gold transition-colors">
                {t("Sobre nosotros", "About Us")}
              </Link>
            </li>
            <li>
              <Link to="/servicios" className="hover:text-gold transition-colors">
                {t("Servicios", "Services")}
              </Link>
            </li>
            <li>
              <Link to="/publicaciones" className="hover:text-gold transition-colors">
                {t("Publicaciones", "Insights")}
              </Link>
            </li>
            <li>
              <Link to="/preguntas-frecuentes" className="hover:text-gold transition-colors">
                {t("Preguntas frecuentes", "FAQ")}
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="hover:text-gold transition-colors">
                {t("Contacto", "Contact")}
              </Link>
            </li>
            <li>
              <Link to="/politica-de-privacidad" className="hover:text-gold transition-colors">
                {t("Política de Privacidad", "Privacy Policy")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base text-gold mb-4">{t("Contacto", "Contact")}</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-gold shrink-0" />
              <a href="mailto:slopez@qiacg.net" className="hover:text-gold transition-colors">
                slopez@qiacg.net
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={14} className="text-gold shrink-0" />
              <a
                href="https://wa.me/573156961279"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                +57 315 696 1279
              </a>
            </li>
            <li className="pt-1 text-xs text-muted-foreground/80">
              {t("Bogotá, Colombia", "Bogota, Colombia")}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © 2026 QIA CONSULTING GROUP SAS (QIACG SAS) · NIT 902029355-8.{" "}
            {t("Todos los derechos reservados.", "All rights reserved.")}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/politica-de-privacidad" className="hover:text-gold transition-colors">
              {t("Política de Privacidad", "Privacy Policy")}
            </Link>
            <span>·</span>
            <span>{t("Bogotá, Colombia", "Bogota, Colombia")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
