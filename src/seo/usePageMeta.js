import { useEffect } from "react";
import { useI18n } from "../i18n/useI18n.js";
import { absoluteUrl, localizePath } from "./paths.js";

function upsertMeta(attribute, key, content) {
  const selector = `meta[${attribute}="${key}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href, extra = {}) {
  const marker = extra.hreflang || extra.id || rel;
  const selector = extra.hreflang
    ? `link[rel="alternate"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
  if (extra.hreflang) el.setAttribute("hreflang", extra.hreflang);
  if (extra.as) el.setAttribute("as", extra.as);
  if (extra.type) el.setAttribute("type", extra.type);
  if (extra.fetchPriority) el.setAttribute("fetchpriority", extra.fetchPriority);
  el.dataset.seo = marker;
}

export function usePageMeta(meta) {
  const { lang } = useI18n();
  const signature = meta ? `${lang}|${meta.title}|${meta.path}|${meta.noindex ? 1 : 0}` : "";

  useEffect(() => {
    if (!meta) return;
    document.title = meta.title;
    document.documentElement.lang = lang === "en" ? "en" : "pl";
    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", meta.noindex ? "noindex, follow" : "index, follow");

    const plPath = localizePath(meta.path === "/404" ? "/" : meta.path, "pl");
    const enPath = localizePath(meta.path === "/404" ? "/" : meta.path, "en");
    const canonicalPath = meta.noindex ? meta.path : localizePath(meta.path, lang);
    const canonical = absoluteUrl(canonicalPath === "/404" ? "/404" : canonicalPath);
    upsertLink("canonical", meta.noindex ? absoluteUrl("/404") : absoluteUrl(localizePath(meta.path, lang)));
    upsertLink("alternate", absoluteUrl(plPath), { hreflang: "pl" });
    upsertLink("alternate", absoluteUrl(enPath), { hreflang: "en" });
    upsertLink("alternate", absoluteUrl(plPath), { hreflang: "x-default" });

    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", meta.image);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", "AmberFlow");
    upsertMeta("property", "og:locale", lang === "en" ? "en_US" : "pl_PL");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", meta.image);

    document.querySelectorAll('link[rel="preload"][data-seo="lcp"]').forEach((node) => node.remove());
    if (meta.preload) {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = meta.preload.href || meta.preload;
      if (meta.preload.srcSet) link.setAttribute("imagesrcset", meta.preload.srcSet);
      if (meta.preload.sizes) link.setAttribute("imagesizes", meta.preload.sizes);
      link.type = meta.preload.type || "image/avif";
      link.setAttribute("fetchpriority", "high");
      link.dataset.seo = "lcp";
      document.head.appendChild(link);
    }

    let script = document.getElementById("ld-json");
    if (!script) {
      script = document.createElement("script");
      script.id = "ld-json";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(meta.jsonLd);
  // The signature string already covers the meta fields this effect reads.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);
}
