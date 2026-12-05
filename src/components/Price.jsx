import { formatQuotedPrice } from "../seo/prices.js";
import { priceDisclaimer } from "../data/exchange.js";

export function PriceText({ usd, lang, askLabel }) {
  return formatQuotedPrice(usd, lang) || askLabel;
}

export function PriceNote({ lang, className = "mt-2 text-xs leading-relaxed text-muted" }) {
  return <p className={className}>{priceDisclaimer(lang)}</p>;
}
