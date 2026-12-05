import { Link } from "react-router-dom";
import { formatDimensions, formatPrice } from "../data/catalog.js";
import { useI18n } from "../i18n/useI18n.js";

export default function ArtworkCard({ work }) {
  const { lang, t } = useI18n();
  const price = formatPrice(work.priceUsd, lang);

  return (
    <article>
      <Link to={`/prace/${work.slug}`} className="group block">
        <div className="bg-paper-deep">
          <img
            src={work.image}
            alt={`${work.title}, ${work.year}`}
            className="w-full transition duration-500 group-hover:opacity-95"
          />
        </div>
        <div className="mt-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-serif text-2xl leading-tight group-hover:text-brass">{work.title}</h3>
            <p className="mt-1 text-sm text-muted">
              {work.year}
              <span className="px-1.5 text-line">·</span>
              {t.techniqueLabel[work.technique]}
            </p>
            <p className="mt-0.5 text-xs text-muted">{formatDimensions(work, lang)}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm">{price ?? t.askPrice}</p>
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
