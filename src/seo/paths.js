import { resolveSiteUrl } from "./siteUrl.js";

function configuredSiteUrl() {
  const fromVite = typeof import.meta.env !== "undefined" && import.meta.env
    ? import.meta.env.VITE_SITE_URL
    : "";
  const fromNode = globalThis.process?.env?.VITE_SITE_URL;
  return resolveSiteUrl(fromVite || fromNode);
}

export const SITE_URL = configuredSiteUrl();

export function stripLocale(pathname) {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return pathname || "/";
}

export function localizePath(path, lang) {
  const bare = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return bare === "/" ? "/en" : `/en${bare}`;
  return bare;
}

export function absoluteUrl(path) {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path}`;
}
