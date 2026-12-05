import { Link } from "react-router-dom";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { describePage } from "../seo/pages.js";
import { usePageMeta } from "../seo/usePageMeta.js";

export default function NotFoundPage() {
  const { lang, t } = useI18n();
  const lp = useLocalePath();
  usePageMeta(describePage({ page: "notfound", lang }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-5xl">{t.notFoundTitle}</h1>
      <p className="mt-4 text-muted">{t.notFoundLead}</p>
      <Link to={lp("/prace")} className="mt-8 inline-block text-sm underline underline-offset-4">
        {t.galleryTitle}
      </Link>
    </div>
  );
}
