import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getConsent, setConsent, loadGA4 } from "../lib/analytics";

const ConsentBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (consent === "granted") {
      loadGA4();
    } else if (consent === null) {
      setVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    setConsent(true);
    loadGA4();
    setVisible(false);
  };

  // No cookie on this site is actually required for it to function (no
  // login, no cart) — so "necessary only" currently means no analytics
  // cookie gets set at all, same outcome as declining.
  const handleNecessaryOnly = () => {
    setConsent(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] bg-ink text-white px-6 py-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center gap-4 justify-between">
        <p className="font-body text-white/70 text-sm text-center sm:text-left">
          We use cookies for basic analytics to understand site usage. See our{" "}
          <Link to="/privacy" className="underline underline-offset-2 hover:text-white">
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleNecessaryOnly}
            className="font-body text-sm font-medium text-white/70 hover:text-white px-4 py-2 rounded-full border border-white/20 transition-colors whitespace-nowrap"
          >
            Necessary Only
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="font-body text-sm font-semibold bg-jade text-white px-5 py-2 rounded-full hover:bg-jade/90 transition-colors whitespace-nowrap"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsentBanner;
