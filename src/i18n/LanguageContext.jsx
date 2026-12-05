import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { strings } from "../i18n.js";
import { localizePath, stripLocale } from "../seo/paths.js";
import { LanguageContext } from "./language-context.js";

export function LanguageProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = location.pathname === "/en" || location.pathname.startsWith("/en/") ? "en" : "pl";

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pl";
  }, [lang]);

  const setLang = (next) => {
    if (next !== "pl" && next !== "en") return;
    if (next === lang) return;
    const bare = stripLocale(location.pathname);
    navigate(`${localizePath(bare, next)}${location.search}${location.hash}`);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: strings[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}
