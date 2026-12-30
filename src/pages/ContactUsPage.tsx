import { useEffect, useRef, useState, type FormEvent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuildingColumns,
  faClock,
  faEnvelope,
  faLocationDot,
  faMapLocationDot,
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";
import { loadTurnstileScript, TURNSTILE_SITE_KEY } from "../utils/turnstile";

// Google Form submission endpoint and field IDs for the Hamilton contact form
const GOOGLE_FORM_ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe1C4SnkmJE60qAz7fCgNVepMIMall-FzkmBpNmqgIKImIHOg/formResponse";

// Displays the Contact Us page with office/worship contacts, registration, contact form, and map
export function ContactUsPage() {
  const { office, sundayWorship } = site.contact;
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);

  // Render the Cloudflare Turnstile widget when a site key is configured
  useEffect(() => {
    const siteKey = TURNSTILE_SITE_KEY;
    if (!siteKey || !turnstileRef.current) return;
    let widgetId: string | undefined;
    let cancelled = false;

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !turnstileRef.current || !window.turnstile) return;
        widgetId = window.turnstile.render(turnstileRef.current, {
          sitekey: siteKey,
          callback: (token: string) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(null),
          "error-callback": () => setTurnstileToken(null),
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) {
        window.turnstile.remove(widgetId);
      }
    };
  }, []);

  // Sends the form fields to Google Forms in the background, then shows the thank-you message
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (TURNSTILE_SITE_KEY && !turnstileToken) return;
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const googleFormData = new FormData();
    googleFormData.append("entry.1000358581", String(data.get("name") ?? ""));
    googleFormData.append("entry.1265018819", String(data.get("email") ?? ""));
    googleFormData.append("entry.1953050882", String(data.get("phone") ?? ""));
    googleFormData.append("entry.634842482", String(data.get("message") ?? ""));
    if (turnstileToken) {
      googleFormData.append("cf-turnstile-response", turnstileToken);
    }

    try {
      await fetch(GOOGLE_FORM_ACTION_URL, {
        method: "POST",
        mode: "no-cors",
        body: googleFormData,
      });
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14">
        <div className="max-w-2xl">
          <p
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-primary)" }}
          >
            {site.shortName}
          </p>
          <h1
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--color-text)" }}
          >
            Contact Us
          </h1>
          <p
            className="mt-3 text-base leading-relaxed"
            style={{ color: "var(--color-text-muted)" }}
          >
            We warmly invite you to join us for worship, prayer, and fellowship.
            Reach out to our office or plan your Sunday visit below.
          </p>
        </div>

        {/* Contact cards: Office & Sunday Worship */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div
            className="rounded-2xl border p-6 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <h2
              className="text-xl font-bold"
              style={{ color: "var(--color-text)" }}
            >
              {office.title}
            </h2>
            <p
              className="mt-1 text-sm font-medium"
              style={{ color: "var(--color-primary)" }}
            >
              {office.name}
            </p>
            <div
              className="mt-4 space-y-3 text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              <p className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="h-4 w-4"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
                />
                <a
                  href={`tel:${office.phone.replace(/\s+/g, "")}`}
                  className="hover:underline"
                >
                  Mob: {office.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="h-4 w-4"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
                />
                <span>{office.email}</span>
              </p>
              {office.registrationUrl && (
                <p className="flex items-center gap-2.5">
                  <FontAwesomeIcon
                    icon={faBuildingColumns}
                    className="h-4 w-4"
                    style={{ color: "var(--color-primary)" }}
                    aria-hidden="true"
                  />
                  <a
                    href={office.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Church Registration (NZ Charities)
                  </a>
                </p>
              )}
            </div>
          </div>

          <div
            className="rounded-2xl border p-6 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <h2
              className="text-xl font-bold"
              style={{ color: "var(--color-text)" }}
            >
              {sundayWorship.title}
            </h2>
            <p
              className="mt-1 text-sm font-medium"
              style={{ color: "var(--color-primary)" }}
            >
              {sundayWorship.name}
            </p>
            <div
              className="mt-4 space-y-3 text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              <p className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="h-4 w-4"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
                />
                <a
                  href={`tel:${sundayWorship.phone.replace(/\s+/g, "")}`}
                  className="hover:underline"
                >
                  Mob: {sundayWorship.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="h-4 w-4"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${sundayWorship.email}`}
                  className="hover:underline"
                >
                  {sundayWorship.email}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
                />
                <span>{sundayWorship.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faClock}
                  className="h-4 w-4"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
                />
                <span>Time: {sundayWorship.time}</span>
              </p>
            </div>
            <div className="mt-6">
              <a
                href={site.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "var(--color-on-primary)",
                }}
              >
                <FontAwesomeIcon
                  icon={faMapLocationDot}
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                <span>Get Directions (Google Maps)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Styled Contact Form below main details */}
        <section
          aria-labelledby="contact-form-heading"
          className="mt-12 rounded-2xl border p-6 shadow-sm sm:p-8"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
          }}
        >
          <h2
            id="contact-form-heading"
            className="text-xl font-bold"
            style={{ color: "var(--color-text)" }}
          >
            Send Us a Message
          </h2>
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            Have a question, prayer request, or planning a visit? Fill out the
            form below and we will get back to you.
          </p>

          {submitted ? (
            <div
              className="mt-6 rounded-xl border p-5 text-sm"
              style={{
                backgroundColor: "var(--color-bg)",
                borderColor: "var(--color-primary)",
                color: "var(--color-text)",
              }}
            >
              <p className="font-semibold">Thank you for reaching out!</p>
              <p className="mt-1" style={{ color: "var(--color-text-muted)" }}>
                We have received your message and will be in touch soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-6 grid gap-4 sm:grid-cols-2"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-text)" }}
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-text)" }}
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text)",
                  }}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-text)" }}
                >
                  Phone (optional)
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="+64 21 ..."
                  className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text)",
                  }}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-text)" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="How can we help or pray for you?"
                  className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text)",
                  }}
                />
              </div>

              <div className="sm:col-span-2 space-y-4">
                {TURNSTILE_SITE_KEY && <div ref={turnstileRef} />}
                <button
                  type="submit"
                  disabled={
                    submitting ||
                    (Boolean(TURNSTILE_SITE_KEY) && !turnstileToken)
                  }
                  className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:opacity-90 disabled:opacity-60"
                  style={{
                    backgroundColor: "var(--color-primary)",
                    color: "var(--color-on-primary)",
                  }}
                >
                  <FontAwesomeIcon
                    icon={faPaperPlane}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Location Map */}
        <div className="mt-12">
          <div
            className="overflow-hidden rounded-2xl border shadow-sm"
            style={{ borderColor: "var(--color-border)" }}
          >
            <iframe
              title="Hamilton Pentecostal Church Location Map"
              src="https://www.google.com/maps?q=Waikato+Chinese+Community+Centre,+47+Lewis+Street,+Glenview,+Hamilton+3206&output=embed"
              className="h-full min-h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
