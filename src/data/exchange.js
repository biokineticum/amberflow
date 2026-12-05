/**
 * Kurs USD/PLN. Źródło: średni kurs NBP, tabela A.
 * https://api.nbp.pl/api/exchangerates/rates/a/usd/
 *
 * `scripts/refresh-rate.mjs` nadpisuje ten plik aktualnym odczytem
 * przed buildem. Gdy NBP nie odpowie, zostaje ostatni zapisany kurs.
 * Kwot w `catalog.js` (USD z ArtMajeur) nie przeliczamy wstecz.
 */
export const nbpUsd = {
  source: "https://api.nbp.pl/api/exchangerates/rates/a/usd/",
  table: "A",
  no: "236/A/NBP/2026",
  date: "2026-12-04",
  mid: 4.1175,
};

const ROUND_TO_PLN = 10;

export function usdToPln(usd) {
  if (usd == null) return null;
  return Math.round((usd * nbpUsd.mid) / ROUND_TO_PLN) * ROUND_TO_PLN;
}

export function formatPln(amount, lang) {
  const formatted = new Intl.NumberFormat(lang === "pl" ? "pl-PL" : "en-US", {
    maximumFractionDigits: 0,
    useGrouping: "always",
  }).format(amount);
  return lang === "pl" ? `${formatted} zł` : `${formatted} PLN`;
}

export function rateLabel(lang) {
  const [year, month, day] = nbpUsd.date.split("-").map(Number);
  const monthsPl = [
    "stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca",
    "lipca", "sierpnia", "września", "października", "listopada", "grudnia",
  ];
  const monthsEn = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const dateText = lang === "pl"
    ? `${day} ${monthsPl[month - 1]} ${year}`
    : `${day} ${monthsEn[month - 1]} ${year}`;
  const rate = nbpUsd.mid.toLocaleString(lang === "pl" ? "pl-PL" : "en-US", {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  });
  return { dateText, rate, no: nbpUsd.no };
}

export function priceDisclaimer(lang) {
  const { dateText, rate, no } = rateLabel(lang);
  if (lang === "pl") {
    return `Cena w złotych jest przybliżona (kurs średni NBP, tabela A nr ${no}, ${dateText}: 1 USD = ${rate} zł) i zaokrąglona do 10 zł. Kwotę końcową potwierdzamy w odpowiedzi na zapytanie. Cena w USD jest kwotą z ArtMajeur, z wliczoną wysyłką.`;
  }
  return `The złoty amount is approximate (NBP table A mid rate ${no}, ${dateText}: 1 USD = ${rate} PLN), rounded to the nearest 10 PLN. The final price is confirmed when you enquire. The USD figure is the ArtMajeur price, shipping included.`;
}
