import { Link, useParams } from "react-router-dom";
import ArtworkCard from "../components/ArtworkCard.jsx";
import { artworkAlt } from "../components/artworkAlt.js";
import ArtworkImage from "../components/ArtworkImage.jsx";
import { PriceNote, PriceText } from "../components/Price.jsx";
import {
  artist,
  artworks,
  formatDimensions,
  getArtwork,
} from "../data/catalog.js";
import {
  artworkDescriptionText,
  isTranslatedDescription,
} from "../data/descriptionsEn.js";
import { imageSizes } from "../data/imageSources.js";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { describePage } from "../seo/pages.js";
import { usePageMeta } from "../seo/usePageMeta.js";

export default function ArtworkPage() {
  const { slug } = useParams();
  const { lang, t } = useI18n();
  const lp = useLocalePath();
  const work = getArtwork(slug);
  usePageMeta(describePage({ page: work ? "artwork" : "notfound", lang, work }));

  if (!work) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h1 className="font-serif text-5xl">{t.notFoundTitle}</h1>
        <p className="mt-4 text-muted">{t.notFoundLead}</p>
        <Link to={lp("/prace")} className="mt-8 inline-block text-sm underline underline-offset-4">
          {t.backToGallery}
        </Link>
      </div>
    );
  }

  const index = artworks.findIndex((item) => item.slug === work.slug);
  const nearby = [artworks[index - 1], artworks[index + 1]].filter(Boolean);

  return (
    <article>
      <div className="border-b border-line bg-[#ece7df]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <nav className="text-sm text-muted" aria-label="breadcrumb">
            <Link to={lp("/")} className="hover:text-ink">{t.nav.home}</Link>
            <span className="px-2" aria-hidden="true">/</span>
            <Link to={lp("/prace")} className="hover:text-ink">{t.galleryTitle}</Link>
            <span className="px-2" aria-hidden="true">/</span>
            <span className="text-ink">{work.title}</span>
          </nav>
          <div className="mt-4 flex justify-center">
            <ArtworkImage
              work={work}
              priority
              alt={artworkAlt(work, t.techniqueLabel[work.technique])}
              sizes={imageSizes.detail}
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brass">{work.year}</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">{work.title}</h1>
          <p className="mt-4 text-sm text-muted">
            <Link to={lp("/o-artystce")} className="underline decoration-line underline-offset-4">{artist.name}</Link>
          </p>

          <div className="mt-8 max-w-2xl">
            <h2 className="text-xs uppercase tracking-[0.18em] text-muted">{t.descriptionLabel}</h2>
            {work.description ? (
              <>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-ink/90">
                  {artworkDescriptionText(work, lang)}
                </p>
                <p className="mt-3 text-xs text-muted">
                  {isTranslatedDescription(work, lang) ? t.descriptionNoteTranslated : t.descriptionNote}
                </p>
              </>
            ) : (
              <p className="mt-3 text-muted">{t.noDescription}</p>
            )}
          </div>
        </div>

        <aside className="h-fit border border-line p-5 lg:sticky lg:top-24">
          <dl className="space-y-4 text-sm">
            <Fact label={t.availability}>
              <span
                className={
                  work.availability === "available"
                    ? "text-pine"
                    : work.availability === "sold"
                      ? "text-muted"
                      : "text-brass"
                }
              >
                {t.availabilityLabel[work.availability]}
              </span>
            </Fact>
            <Fact label={t.price}>
              <PriceText usd={work.priceUsd} lang={lang} askLabel={t.askPrice} />
              <PriceNote lang={lang} />
            </Fact>
            <Fact label={t.medium}>
              {t.techniqueLabel[work.technique]}
              <span className="mt-1 block text-xs text-muted">
                {t.mediumOriginal}: {work.medium}
              </span>
            </Fact>
            <Fact label={t.dimensions}>
              {formatDimensions(work, lang)}
              <span className="mt-1 block text-xs text-muted">{t.dimensionsNote}</span>
            </Fact>
            {work.condition && <Fact label={t.condition}>{t.conditionLabel[work.condition]}</Fact>}
            {work.themes.length > 0 && (
              <Fact label={t.theme}>{work.themes.map((key) => t.themeLabel[key]).join(" · ")}</Fact>
            )}
          </dl>

          {work.saleNote && <p className="mt-5 text-sm leading-relaxed text-ink/80">{t.saleNote[work.saleNote]}</p>}
          {work.availability === "sold" && <p className="mt-5 text-sm leading-relaxed text-muted">{t.soldNote}</p>}
          {work.availability === "inquiry" && !work.saleNote && (
            <p className="mt-5 text-sm leading-relaxed text-muted">{t.inquiryNote}</p>
          )}
          <p className="mt-4 text-xs text-muted">{t.prints}</p>

          <Link
            to={`${lp("/kontakt")}?praca=${work.slug}`}
            className="mt-6 flex h-12 items-center justify-center bg-ink px-4 text-sm text-paper"
          >
            {t.inquireThis}
          </Link>
          <a
            href={work.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex h-12 items-center justify-center border border-ink px-4 text-sm"
          >
            {t.artmajeur}
          </a>
          {work.artfinderUrl && (
            <a
              href={work.artfinderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex h-12 items-center justify-center border border-ink px-4 text-sm"
            >
              {t.artfinder}
            </a>
          )}
        </aside>
      </div>

      {nearby.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <h2 className="font-serif text-3xl">{t.nearby}</h2>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
            {nearby.map((item) => (
              <ArtworkCard key={item.id} work={item} heading="h3" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function Fact({ label, children }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="mt-1 leading-relaxed">{children}</dd>
    </div>
  );
}
