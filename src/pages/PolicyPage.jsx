import { Link } from "react-router-dom";
import { policies } from "../content/policies.js";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { describePage } from "../seo/pages.js";
import { usePageMeta } from "../seo/usePageMeta.js";

const ORDER = [
  ["shipping", "/wysylka"],
  ["returns", "/zwroty"],
  ["privacy", "/polityka-prywatnosci"],
];

export default function PolicyPage({ page }) {
  const { lang, t } = useI18n();
  const lp = useLocalePath();
  const copy = policies[lang][page];
  usePageMeta(describePage({ page, lang }));

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-5xl leading-tight">{copy.title}</h1>
      <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">{copy.updated}</p>
      <p className="mt-6 text-lg leading-relaxed text-ink/85">{copy.lead}</p>
      <div className="mt-10 space-y-8">
        {copy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-3xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-3 leading-relaxed text-ink/85">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      <nav className="mt-12 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-6 text-sm" aria-label={t.legalNav}>
        {ORDER.map(([key, path]) =>
          key === page ? (
            <span key={key} className="text-ink">
              {t.legal[key]}
            </span>
          ) : (
            <Link key={key} to={lp(path)} className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              {t.legal[key]}
            </Link>
          ),
        )}
        <Link to={lp("/kontakt")} className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
          {t.nav.contact}
        </Link>
      </nav>
    </article>
  );
}
