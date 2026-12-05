import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { artist, contact } from "../data/catalog.js";

const links = [
  { to: "/", key: "home", end: true },
  { to: "/prace", key: "works" },
  { to: "/o-artystce", key: "about" },
  { to: "/kontakt", key: "contact" },
];

function LangSwitch({ className = "" }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div className={`flex items-center gap-1 text-xs tracking-[0.14em] ${className}`} role="group" aria-label={t.langLabel}>
      {["pl", "en"].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={`px-2 py-1 uppercase ${lang === code ? "text-ink" : "text-muted hover:text-ink"}`}
          aria-pressed={lang === code}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export default function Layout() {
  const { t } = useI18n();
  const lp = useLocalePath();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#tresc"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        {t.skip}
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <NavLink to={lp("/")} className="group flex items-baseline gap-2" end>
            <span className="font-serif text-2xl tracking-tight">{t.brand}</span>
            <span className="hidden text-[0.68rem] uppercase tracking-[0.22em] text-muted sm:inline">
              {t.brandTag}
            </span>
          </NavLink>

          <nav className="hidden items-center gap-7 md:flex" aria-label="main">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={lp(link.to)}
                end={link.end}
                className={({ isActive }) =>
                  `text-sm tracking-wide ${isActive ? "text-brass" : "text-ink/80 hover:text-ink"}`
                }
              >
                {t.nav[link.key]}
              </NavLink>
            ))}
            <LangSwitch />
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <LangSwitch />
            <button
              type="button"
              className="grid h-11 w-11 place-items-center"
              aria-expanded={open}
              aria-label={open ? t.menuClose : t.menuOpen}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-line px-4 py-3 md:hidden" aria-label="mobile">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={lp(link.to)}
                end={link.end}
                className={({ isActive }) =>
                  `block py-3 text-lg ${isActive ? "text-brass" : "text-ink"}`
                }
              >
                {t.nav[link.key]}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main id="tresc">
        <Outlet />
      </main>

      <footer className="mt-20 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <p className="font-serif text-2xl">{t.brand}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{t.footerBlurb}</p>
            <nav className="mt-4 space-y-2 text-sm" aria-label={t.nav.home}>
              {links.map((link) => (
                <NavLink key={link.to} to={lp(link.to)} end={link.end} className="block text-muted hover:text-ink">
                  {t.nav[link.key]}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="text-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t.nav.contact}</p>
            <p className="mt-3">{contact.address}</p>
            <a className="mt-1 block underline decoration-line underline-offset-4" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a className="mt-1 block" href={contact.phoneHref}>
              {contact.phone}
            </a>
          </div>
          <div className="text-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t.social}</p>
            <a className="mt-3 block underline decoration-line underline-offset-4" href={artist.artmajeur} target="_blank" rel="noreferrer">
              ArtMajeur
            </a>
            <a className="mt-2 block underline decoration-line underline-offset-4" href={contact.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className="mt-2 block underline decoration-line underline-offset-4" href={contact.tiktok} target="_blank" rel="noreferrer">
              TikTok
            </a>
          </div>
        </div>
        <div className="border-t border-line px-4 py-5 text-center text-xs text-muted">
          © {new Date().getFullYear()} Biokineticum Dariusz Mosler. {t.rights}
        </div>
      </footer>
    </div>
  );
}
