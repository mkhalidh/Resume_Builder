const CONSENT_KEY = "cookie-consent";
const GA_MEASUREMENT_ID = "G-ZQ95L5LNJ7";

export const getConsent = () => {
  const stored = localStorage.getItem(CONSENT_KEY);
  if (stored === "granted" || stored === "denied") return stored;
  return null;
};

export const setConsent = (granted) => {
  localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
};

// Mirrors the gtag.js loader that used to be a static, unconditional script
// in index.html — moved into JS so ConsentBanner controls when it runs.
// Currently called unconditionally on every visit (page views, the
// resume_download event, and country are treated as core analytics); kept
// as a JS-triggered loader rather than a static tag so any future,
// non-essential tracking can gate itself behind getConsent() === "granted"
// without needing to touch index.html again.
export const loadGA4 = () => {
  if (typeof window.gtag === "function") return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
};
