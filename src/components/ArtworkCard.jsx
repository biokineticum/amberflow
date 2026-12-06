import { Link } from "react-router-dom";
import { formatDimensions } from "../data/catalog.js";
import { imageSizes } from "../data/imageSources.js";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { artworkAlt } from "./artworkAlt.js";
import ArtworkImage from "./ArtworkImage.jsx";
import { PriceText } from "./Price.jsx";

export default function ArtworkCard({ work, heading = "h2", priority = false }) {
  const { lang, t } = useI18n();
  const lp = useLocalePath();
  const Title = heading;

  return (
    <article>
      <Link to={lp(`/prace/${work.slug}`)} className="group block">
        <div className="bg-paper-deep">
          <ArtworkImage
            work={work}
            priority={priority}
            alt={artworkAlt(work, t.techniqueLabel[work.technique])}
            sizes={imageSizes.card}
            className="h-auto w-full transition duration-500 group-hover:opacity-95"
          />
        </div>
        <div className="mt-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Title className="font-serif text-2xl leading-tight group-hover:text-brass">{work.title}</Title>
            <p className="mt-1 text-sm text-muted">
              {work.year}
              <span className="px-1.5 text-line">·</span>
              {t.techniqueLabel[work.technique]}
            </p>
            <p className="mt-0.5 text-xs text-muted">{formatDimensions(work, lang)}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm">{PriceText({ usd: work.priceUsd, lang, askLabel: t.askPrice })}</p>
            <p
              className={`mt-1 text-[0.68rem] uppercase tracking-[0.16em] ${
                work.availability === "available"
                  ? "text-pine"
                  : work.availability === "sold"
                    ? "text-muted"
                    : "text-brass"
              }`}
            >
              {t.availabilityLabel[work.availability]}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
