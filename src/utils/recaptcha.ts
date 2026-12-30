// Helper for loading and running Google reCAPTCHA v3 on forms

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (
        siteKey: string,
        options: { action: string },
      ) => Promise<string>;
    };
  }
}

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY as
  string | undefined;

let scriptPromise: Promise<void> | null = null;

// Load the Google reCAPTCHA v3 script once when a site key is configured
function loadRecaptchaScript(siteKey: string): Promise<void> {
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    if (window.grecaptcha) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load reCAPTCHA"));
    document.head.appendChild(script);
  });

  return scriptPromise;
}

// Preload the reCAPTCHA v3 script on page mount so the badge appears
export function preloadRecaptcha(): void {
  if (!RECAPTCHA_SITE_KEY) return;
  loadRecaptchaScript(RECAPTCHA_SITE_KEY).catch(() => {});
}

// Run reCAPTCHA v3 for a given form action and return the token (or null if no site key is set)
export async function executeRecaptcha(action: string): Promise<string | null> {
  if (!RECAPTCHA_SITE_KEY) return null;

  await loadRecaptchaScript(RECAPTCHA_SITE_KEY);

  return new Promise((resolve, reject) => {
    if (!window.grecaptcha) {
      reject(new Error("reCAPTCHA is not available"));
      return;
    }

    window.grecaptcha.ready(() => {
      window
        .grecaptcha!.execute(RECAPTCHA_SITE_KEY, { action })
        .then(resolve)
        .catch(reject);
    });
  });
}
