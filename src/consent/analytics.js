const GA_MEASUREMENT_ID = "G-PQFBWD3PJS";

function readChoice(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeChoice(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Private mode keeps the choice for this visit only. */
  }
}

export const CONSENT_KEY = "amberflow-consent";
export { readChoice, writeChoice };

/**
 * Google Analytics 4 only, and only after consent.
 * Do not load Google Ads (AW- measurement or conversion events).
 */
export function loadGa4() {
  if (typeof window === "undefined" || window.__amberflowGa) return;
  if (!GA_MEASUREMENT_ID.startsWith("G-")) return;
  window.__amberflowGa = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export async function loadVercelAnalytics() {
  if (typeof window === "undefined" || window.__amberflowVa) return;
  window.__amberflowVa = true;
  const { inject } = await import("@vercel/analytics");
  inject({ framework: "react" });
}
