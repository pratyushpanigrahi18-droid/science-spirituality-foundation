
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type Language = "en" | "hi";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (english: string, hindi: string) => string;
}

const LanguageContext = createContext<
  LanguageContextType | undefined
>(undefined);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem("ssf-language") === "hi"
        ? "hi"
        : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;

    try {
      localStorage.setItem("ssf-language", language);
    } catch {
      // Language switching still works without storage.
    }
  }, [language]);

  const t = (english: string, hindi: string) =>
    language === "hi" ? hindi : english;

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used within LanguageProvider"
    );
  }

  return context;
}

