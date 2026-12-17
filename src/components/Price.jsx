import { formatQuotedPrice } from "../seo/prices.js";
import { priceDisclaimer } from "../data/exchange.js";

export function PriceText({ work, lang, askLabel }) {
  return formatQuotedPrice(work, lang) || askLabel;
}

export function PriceNote({ lang, className = "mt-2 text-xs leading-relaxed text-muted" }) {
  return <p className={className}>{priceDisclaimer(lang)}</p>;
}
