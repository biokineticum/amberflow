import { useContext } from "react";
import { LanguageContext } from "./language-context.js";

export function useI18n() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useI18n must be used within LanguageProvider");
  return value;
}
