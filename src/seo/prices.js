import { formatPrice } from "../data/catalog.js";
import { formatPln } from "../data/exchange.js";

export function formatQuotedPrice(work, lang) {
  if (!work || work.priceUsd == null || work.pricePln == null) return null;
  const pln = formatPln(work.pricePln, lang);
  const dollars = formatPrice(work.priceUsd, lang);
  if (lang === "pl") return `${pln} (${dollars})`;
  return `${dollars} (${pln})`;
}
