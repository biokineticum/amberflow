import fs from "node:fs";

const target = new URL("../src/data/exchange.js", import.meta.url);
const endpoint = "https://api.nbp.pl/api/exchangerates/rates/a/usd/?format=json";

try {
  const response = await fetch(endpoint, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`NBP ${response.status}`);
  const data = await response.json();
  const rate = data.rates?.[0];
  if (!rate || typeof rate.mid !== "number" || !rate.effectiveDate || !rate.no) {
    throw new Error("NBP response missing mid rate");
  }
  const source = fs.readFileSync(target, "utf8");
  const next = source
    .replace(/no: ".*",/, `no: "${rate.no}",`)
    .replace(/date: ".*",/, `date: "${rate.effectiveDate}",`)
    .replace(/mid: [0-9.]+,/, `mid: ${rate.mid},`);
  if (next !== source) fs.writeFileSync(target, next);
  console.log(`NBP USD/PLN ${rate.mid} (${rate.no}, ${rate.effectiveDate})`);
} catch (error) {
  console.warn(`Keeping the stored NBP rate (${error.message}).`);
}
