import { createContext, useContext, useState } from "react";
import translations from "../translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("bn");
  const toggle = () => setLang((l) => (l === "bn" ? "en" : "bn"));
  // t("header.title") → translations[lang].header.title
  const t = (key) => {
    const keys = key.split(".");
    let val = translations[lang];
    for (const k of keys) val = val?.[k];
    return val ?? key;
  };
  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}