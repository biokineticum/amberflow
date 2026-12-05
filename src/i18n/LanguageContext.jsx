import { useEffect, useState } from "react";
import { strings } from "../i18n.js";
import { LanguageContext } from "./language-context.js";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === "undefined") return "pl";
    const saved = window.localStorage.getItem("amberflow-lang");
    return saved === "en" || saved === "pl" ? saved : "pl";
  });

  useEffect(() => {
    window.localStorage.setItem("amberflow-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next) => {
    if (next === "pl" || next === "en") setLangState(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: strings[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}
