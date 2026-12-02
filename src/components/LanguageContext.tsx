import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Language = "es" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (es: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("es");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("language");
      if (saved === "en") {
        setLangState("en");
        document.documentElement.lang = "en";
      } else {
        document.documentElement.lang = "es";
      }
    } catch {
      document.documentElement.lang = "es";
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem("language", newLang);
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = newLang;
    }
  };

  const t = (es: string, en: string) => (lang === "en" ? en : es);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export function useOptionalLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context !== undefined) {
    return context;
  }

  let fallbackLang: Language = "es";
  if (typeof window !== "undefined") {
    try {
      if (window.localStorage.getItem("language") === "en") {
        fallbackLang = "en";
      }
    } catch {
      fallbackLang = "es";
    }
  }

  return {
    lang: fallbackLang,
    setLang: () => {},
    t: (es: string, en: string) => (fallbackLang === "en" ? en : es),
  };
}
