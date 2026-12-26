import { Link } from "react-router-dom";
import { artist } from "../data/catalog.js";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { describePage } from "../seo/pages.js";
import { usePageMeta } from "../seo/usePageMeta.js";

const portrait = artist.portrait;
const portraitSizes = "288px";

export default function AboutPage() {
  const { lang, t } = useI18n();
  const lp = useLocalePath();
  usePageMeta(describePage({ page: "about", lang }));

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:grid-rows-[auto_1fr] lg:gap-y-8">
      <figure className="order-first mx-auto w-full max-w-[18rem] lg:order-none lg:col-start-2 lg:row-start-1">
        <picture className="block">
          <source
            type="image/avif"
            srcSet={`${portrait.src.replace(".jpg", `-${portrait.smallSize}.avif`)} ${portrait.smallSize}w, ${portrait.src.replace(".jpg", ".avif")} ${portrait.size}w`}
            sizes={portraitSizes}
          />
          <source
            type="image/webp"
            srcSet={`${portrait.src.replace(".jpg", `-${portrait.smallSize}.webp`)} ${portrait.smallSize}w, ${portrait.src.replace(".jpg", ".webp")} ${portrait.size}w`}
            sizes={portraitSizes}
          />
          <img
            src={portrait.src}
            alt={t.portraitAlt}
            width={portrait.size}
            height={portrait.size}
            sizes={portraitSizes}
            fetchPriority="high"
            decoding="async"
            className="aspect-square w-full border border-line object-cover"
          />
        </picture>
      </figure>

      <article className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <p className="text-xs uppercase tracking-[0.22em] text-brass">{artist.location}</p>
        <h1 className="mt-3 font-serif text-5xl leading-tight">{artist.name}</h1>
        <blockquote className="mt-8 border-l border-brass pl-5">
          <p className="font-serif text-2xl italic leading-snug">“{artist.quote}”</p>
          {t.quoteTranslation && <p className="mt-3 text-sm text-muted">{t.quoteTranslation}</p>}
        </blockquote>
        <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed">
          {t.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        {t.bioTranslation && <p className="mt-6 text-sm text-muted">{t.bioTranslation}</p>}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to={lp("/prace")} className="inline-flex h-12 items-center justify-center bg-ink px-5 text-sm text-paper">
            {t.viewWorks}
          </Link>
          <a
            href={artist.artmajeur}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center border border-ink px-5 text-sm"
          >
            {t.artmajeurBuy}
          </a>
          <a
            href={artist.artfinder}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center border border-ink px-5 text-sm"
          >
            {t.artfinderBuy}
          </a>
        </div>
      </article>

      <aside className="h-fit border border-line p-5 text-sm lg:sticky lg:top-24 lg:col-start-2 lg:row-start-2">
        <h2 className="text-xs uppercase tracking-[0.18em] text-muted">{t.facts}</h2>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="text-muted">{t.born}</dt>
            <dd>{artist.born}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.place}</dt>
            <dd>{artist.location}, {lang === "pl" ? "Polska" : "Poland"}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.nationality}</dt>
            <dd>{lang === "pl" ? "Polska" : artist.nationality}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.education}</dt>
            <dd>
              {artist.education.years}
              <span className="mt-1 block">{artist.education.school}</span>
              <span className="text-muted">{artist.education.place}</span>
            </dd>
          </div>
          <div>
            <dt className="text-muted">{t.influences}</dt>
            <dd>{artist.influences.join(", ")}</dd>
            <p className="mt-1 text-xs text-muted">{t.influencesNote}</p>
          </div>
        </dl>
      </aside>
    </div>
  );
}
