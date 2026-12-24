import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ArtworkCard from "../components/ArtworkCard.jsx";
import { PriceNote } from "../components/Price.jsx";
import { artworks, sortArtworks, techniqueKeys, themeKeys } from "../data/catalog.js";
import { descriptionsEn } from "../data/descriptionsEn.js";
import { useI18n } from "../i18n/useI18n.js";
import { describePage } from "../seo/pages.js";
import { usePageMeta } from "../seo/usePageMeta.js";

const STATUSES = ["available", "inquiry", "sold"];

export default function GalleryPage() {
  const { lang, t } = useI18n();
  usePageMeta(describePage({ page: "gallery", lang }));
  const [params, setParams] = useSearchParams();
  const status = params.get("dostepnosc") || "";
  const technique = params.get("technika") || "";
  const theme = params.get("temat") || "";
  const query = params.get("q") || "";

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = artworks.filter((work) => {
      if (status && work.availability !== status) return false;
      if (technique && work.technique !== technique) return false;
      if (theme && !work.themes.includes(theme)) return false;
      if (!needle) return true;
      return (
        work.title.toLowerCase().includes(needle) ||
        String(work.year).includes(needle) ||
        `${work.description || ""} ${descriptionsEn[work.slug] || ""}`.toLowerCase().includes(needle)
      );
    });
    return sortArtworks(list);
  }, [status, technique, theme, query]);

  const active = Boolean(status || technique || theme || query);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-5xl">{t.galleryTitle}</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/80">{t.galleryLead}</p>
      <PriceNote lang={lang} className="mt-3 max-w-2xl text-sm leading-relaxed text-muted" />

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t.availability}>
        <FilterChip active={!status} onClick={() => setParam("dostepnosc", "")}>
          {t.all}
        </FilterChip>
        {STATUSES.map((key) => (
          <FilterChip key={key} active={status === key} onClick={() => setParam("dostepnosc", status === key ? "" : key)}>
            {t.availabilityLabel[key]}
          </FilterChip>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm">
          <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">{t.search}</span>
          <input
            value={query}
            onChange={(event) => setParam("q", event.target.value)}
            placeholder={t.searchPlaceholder}
            className="h-11 w-full border border-line bg-paper px-3 outline-none focus:border-ink"
          />
        </label>
        <Select
          label={t.technique}
          value={technique}
          onChange={(value) => setParam("technika", value)}
          options={techniqueKeys.map((key) => ({ value: key, label: t.techniqueLabel[key] }))}
          allLabel={t.all}
        />
        <Select
          label={t.theme}
          value={theme}
          onChange={(value) => setParam("temat", value)}
          options={themeKeys
            .filter((key) => artworks.some((work) => work.themes.includes(key)))
            .map((key) => ({ value: key, label: t.themeLabel[key] }))}
          allLabel={t.all}
        />
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-muted">
        <p>
          {filtered.length} {filtered.length === 1 ? t.result : t.results}
        </p>
        {active && (
          <button type="button" className="underline underline-offset-4" onClick={() => setParams({}, { replace: true })}>
            {t.clear}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-muted">{t.empty}</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((work, index) => (
            <ArtworkCard key={work.id} work={work} priority={index === 0} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`h-10 border px-4 text-sm ${active ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-ink"}`}
    >
      {children}
    </button>
  );
}

function Select({ label, value, onChange, options, allLabel }) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full border border-line bg-paper px-3 outline-none focus:border-ink"
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
