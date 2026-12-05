import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useI18n, useLocalePath } from "../i18n/useI18n.js";
import { CONSENT_KEY, loadGa4, loadVercelAnalytics, readChoice, writeChoice } from "./analytics.js";
import { ConsentContext } from "./context.js";

export function ConsentProvider({ children }) {
  const [choice, setChoice] = useState(null);
  const [ready, setReady] = useState(false);
  const [forceOpen, setForceOpen] = useState(false);

  useEffect(() => {
    const stored = readChoice(CONSENT_KEY);
    if (stored === "accepted" || stored === "rejected") setChoice(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (choice !== "accepted") return;
    loadGa4();
    loadVercelAnalytics();
  }, [choice]);

  const accept = () => {
    writeChoice(CONSENT_KEY, "accepted");
    setChoice("accepted");
    setForceOpen(false);
  };

  const reject = () => {
    writeChoice(CONSENT_KEY, "rejected");
    setChoice("rejected");
    setForceOpen(false);
  };

  const reopen = () => setForceOpen(true);
  const showBanner = ready && (forceOpen || choice === null);

  return (
    <ConsentContext.Provider value={{ choice, accept, reject, reopen }}>
      {children}
      {showBanner ? <CookieBanner onAccept={accept} onReject={reject} /> : null}
    </ConsentContext.Provider>
  );
}

function CookieBanner({ onAccept, onReject }) {
  const { t } = useI18n();
  const lp = useLocalePath();
  return (
    <div
      role="region"
      aria-label={t.consent.label}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper/95 p-4 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl text-sm leading-relaxed text-ink/85">
          {t.consent.body}{" "}
          <Link to={lp("/polityka-prywatnosci")} className="underline decoration-line underline-offset-4">
            {t.legal.privacy}
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" className="h-11 border border-ink px-4 text-sm" onClick={onReject}>
            {t.consent.reject}
          </button>
          <button type="button" className="h-11 bg-ink px-4 text-sm text-paper" onClick={onAccept}>
            {t.consent.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
