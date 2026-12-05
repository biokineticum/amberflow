import { formatPrice } from "../data/catalog.js";
import { formatPln, usdToPln } from "../data/exchange.js";

export function formatQuotedPrice(usd, lang) {
  if (usd == null) return null;
  const pln = formatPln(usdToPln(usd), lang);
  const dollars = formatPrice(usd, lang);
  if (lang === "pl") return `ok. ${pln} (${dollars})`;
  return `${dollars} (about ${pln})`;
}
