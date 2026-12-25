/**
 * Ceny na stronie to ceny z ArtMajeur, przepisane wprost.
 *
 * `pricePln` i `priceUsd` w `catalog.js` pochodzą z karty dzieła na ArtMajeur
 * (odczyt 17 grudnia 2026) i zawierają wysyłkę. Strona ich nie przelicza,
 * więc kwoty zgadzają się z tym, co kupujący widzi na ArtMajeur.
 * Wcześniej złotówki liczono z USD po kursie NBP i zaokrąglano do 10 zł,
 * co dawało inne kwoty niż na ArtMajeur.
 */

export const artmajeurPrices = {
  source: "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler",
  date: "2026-12-17",
};

export function formatPln(amount, lang) {
  if (amount == null) return null;
  const formatted = new Intl.NumberFormat(lang === "pl" ? "pl-PL" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: "always",
  }).format(amount);
  return lang === "pl" ? `${formatted} zł` : `${formatted} PLN`;
}

export function priceDisclaimer(lang) {
  if (lang === "pl") {
    return "Ceny w złotych i w USD są cenami z ArtMajeur, z wliczoną wysyłką. Kwotę końcową potwierdzamy w odpowiedzi na zapytanie.";
  }
  return "The złoty and USD prices are the ArtMajeur prices, shipping included. The final price is confirmed when you enquire.";
}
