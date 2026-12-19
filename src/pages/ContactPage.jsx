import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useConsent } from "../consent/useConsent.js";
import { artist, artworks, contact, getArtwork, sortArtworks } from "../data/catalog.js";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { describePage } from "../seo/pages.js";
import { usePageMeta } from "../seo/usePageMeta.js";

export default function ContactPage() {
  const { lang, t } = useI18n();
  const lp = useLocalePath();
  const { choice } = useConsent();
  usePageMeta(describePage({ page: "contact", lang }));
  const [params] = useSearchParams();
  const [showMap, setShowMap] = useState(false);
  const prefill = getArtwork(params.get("praca") || "");
  const ordered = useMemo(() => sortArtworks(artworks), []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [slug, setSlug] = useState(prefill?.slug || "");
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSlug(prefill?.slug || "");
    setMessage(t.defaultMessage(prefill?.title || ""));
    setReady(null);
  }, [prefill, t]);

  const selected = getArtwork(slug);

  const onWorkChange = (value) => {
    setSlug(value);
    const next = getArtwork(value);
    setMessage(t.defaultMessage(next?.title || ""));
  };

  const compose = (event) => {
    event.preventDefault();
    const body = `${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}${phone.trim() ? `\n${phone.trim()}` : ""}`;
    const subject = selected
      ? `${lang === "pl" ? "Zapytanie o obraz" : "Artwork enquiry"}: ${selected.title}`
      : lang === "pl"
        ? "Zapytanie — galeria AmberFlow"
        : "Enquiry — AmberFlow gallery";
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setReady({ subject, body, href });
    setCopied(false);
    window.location.href = href;
  };

  const copyText = async () => {
    if (!ready) return;
    try {
      await navigator.clipboard.writeText(`To: ${contact.email}\nSubject: ${ready.subject}\n\n${ready.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&z=14&output=embed`;

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2">
      <div>
        <h1 className="font-serif text-5xl">{t.contactTitle}</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-ink/80">{t.contactLead}</p>
        <p className="mt-4 text-sm">
          <Link to={lp("/wysylka")} className="underline decoration-line underline-offset-4">{t.legal.shipping}</Link>
          <span className="px-2 text-muted" aria-hidden="true">·</span>
          <Link to={lp("/zwroty")} className="underline decoration-line underline-offset-4">{t.legal.returns}</Link>
          <span className="px-2 text-muted" aria-hidden="true">·</span>
          <Link to={lp("/polityka-prywatnosci")} className="underline decoration-line underline-offset-4">{t.legal.privacy}</Link>
        </p>

        <form onSubmit={compose} className="mt-8 space-y-4">
          <Field label={t.formName} required>
            <input required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} autoComplete="name" />
          </Field>
          <Field label={t.formEmail} required>
            <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} autoComplete="email" />
          </Field>
          <Field label={t.formPhone}>
            <input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={inputClass} autoComplete="tel" />
          </Field>
          <Field label={t.formWork}>
            <select value={slug} onChange={(event) => onWorkChange(event.target.value)} className={inputClass}>
              <option value="">{t.formWorkNone}</option>
              {ordered.map((work) => (
                <option key={work.id} value={work.slug}>
                  {work.title} — {t.availabilityLabel[work.availability]}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t.formMessage} required>
            <textarea required rows={6} value={message} onChange={(event) => setMessage(event.target.value)} className={`${inputClass} h-auto py-3`} />
          </Field>
          <button type="submit" className="h-12 w-full bg-ink text-sm tracking-wide text-paper sm:w-auto sm:px-8">
            {t.formSend}
          </button>
          <p className="text-xs text-muted">{t.formHint}</p>
        </form>

        {ready && (
          <div className="mt-6 border border-line p-4">
            <p className="font-medium">{t.formCopiedTitle}</p>
            <p className="mt-1 text-sm text-muted">{t.formCopied}</p>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed">{ready.body}</pre>
            <button type="button" onClick={copyText} className="mt-3 text-sm underline underline-offset-4">
              {copied ? t.copied : t.copy}
            </button>
          </div>
        )}
      </div>

      <aside className="space-y-6">
        <div className="border border-line p-5 text-sm">
          <p className="text-xs uppercase tracking-[0.18em] text-muted">{t.address}</p>
          <p className="mt-2">{contact.address}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted">{t.email}</p>
          <a className="mt-2 block underline underline-offset-4" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted">{t.phone}</p>
          <a className="mt-2 block" href={contact.phoneHref}>
            {contact.phone}
          </a>
          <a
            className="mt-6 inline-block text-sm underline underline-offset-4"
            href="https://www.artmajeur.com/weronika-ambrozkiewicz-mosler"
            target="_blank"
            rel="noreferrer"
          >
            {t.artmajeurBuy}
          </a>
          <a
            className="mt-2 block text-sm underline underline-offset-4"
            href={artist.artfinder}
            target="_blank"
            rel="noreferrer"
          >
            {t.artfinderBuy}
          </a>
        </div>
        <div className="aspect-[4/3] overflow-hidden border border-line">
          {choice === "accepted" || showMap ? (
            <iframe
              title={contact.address}
              src={mapSrc}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="grid h-full place-items-center bg-paper-deep p-6 text-center">
              <div>
                <p className="text-sm leading-relaxed text-muted">{t.mapNote}</p>
                <button type="button" className="mt-4 h-11 border border-ink px-4 text-sm" onClick={() => setShowMap(true)}>
                  {t.showMap}
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

const inputClass = "h-11 w-full border border-line bg-paper px-3 outline-none focus:border-ink";

function Field({ label, required, children }) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">
        {label}
        {required ? " *" : ""}
      </span>
      {children}
    </label>
  );
}
