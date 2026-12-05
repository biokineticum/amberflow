export const SITE_URL = "https://amberflow.vercel.app";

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
