import { Link } from "react-router-dom";
import ArtworkCard from "../components/ArtworkCard.jsx";
import { artworkAlt } from "../components/artworkAlt.js";
import ArtworkImage from "../components/ArtworkImage.jsx";
import { PriceNote, PriceText } from "../components/Price.jsx";
import {
  artist,
  artworkBySlugList,
  artworks,
  featuredSlugs,
  getArtwork,
  heroSlug,
} from "../data/catalog.js";
import { imageSizes } from "../data/imageSources.js";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { describePage } from "../seo/pages.js";
import { usePageMeta } from "../seo/usePageMeta.js";

export default function HomePage() {
  const { lang, t } = useI18n();
  const lp = useLocalePath();
  const hero = getArtwork(heroSlug);
  const selected = artworkBySlugList(featuredSlugs).filter((work) => work.slug !== heroSlug);
  const availableCount = artworks.filter((work) => work.availability === "available").length;
  usePageMeta(describePage({ page: "home", lang }));

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center lg:grid-cols-12">
          <div className="bg-[#ece7df] lg:col-span-7">
            <ArtworkImage
              work={hero}
              priority
              alt={artworkAlt(hero, t.techniqueLabel[hero.technique])}
              sizes={imageSizes.hero}
              className="h-auto w-full"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-5 lg:px-10 lg:py-12">
            <p className="text-xs uppercase tracking-[0.22em] text-brass">{t.heroKicker}</p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] sm:text-5xl">{artist.name}</h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80">{t.heroLead}</p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="font-serif text-2xl leading-tight">{hero.title}</p>
              <p className="mt-1 text-sm text-muted">
                {hero.year}
                <span className="px-1.5">·</span>
                {t.techniqueLabel[hero.technique]}
              </p>
              <p className="mt-3 text-sm">
                <PriceText usd={hero.priceUsd} lang={lang} askLabel={t.askPrice} />
                <span className="ml-2 text-xs uppercase tracking-[0.14em] text-pine">
                  {t.availabilityLabel[hero.availability]}
                </span>
              </p>
              <PriceNote lang={lang} />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to={lp(`/prace/${hero.slug}`)}
                className="inline-flex h-12 items-center justify-center bg-ink px-5 text-sm tracking-wide text-paper"
              >
                {t.viewWork}
              </Link>
              <Link
                to={lp("/prace")}
                className="inline-flex h-12 items-center justify-center border border-ink px-5 text-sm tracking-wide"
              >
                {t.viewWorks}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-4xl">{t.selected}</h2>
            <p className="mt-2 max-w-xl text-sm text-muted">{t.selectedLead}</p>
          </div>
          <p className="text-sm text-muted">
            {availableCount} · {t.availabilityLabel.available.toLowerCase()}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {selected.map((work) => (
            <ArtworkCard key={work.id} work={work} />
          ))}
        </div>
        <div className="mt-2">
          <Link to={`${lp("/prace")}?dostepnosc=available`} className="text-sm underline decoration-line underline-offset-4">
            {t.seeAvailable}
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center">
          <blockquote>
            <p className="font-serif text-3xl leading-snug italic sm:text-4xl">“{artist.quote}”</p>
            {t.quoteTranslation && <p className="mt-4 text-sm text-muted">{t.quoteTranslation}</p>}
          </blockquote>
          <div>
            <h2 className="font-serif text-3xl">{t.aboutTeaserTitle}</h2>
            <p className="mt-4 leading-relaxed text-ink/80">{t.aboutTeaser}</p>
            <Link to={lp("/o-artystce")} className="mt-6 inline-block text-sm underline decoration-line underline-offset-4">
              {t.readBio}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
