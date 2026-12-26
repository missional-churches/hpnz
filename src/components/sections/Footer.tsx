import { MessageCircle } from "lucide-react";
import site from "../../data/site.json";

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t px-4 pt-14 pb-8 text-sm"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
        color: "var(--color-text-muted)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
        <div>
          <p
            className="text-lg font-bold"
            style={{ color: "var(--color-primary)" }}
          >
            {site.siteName}
          </p>
          <p className="mt-2">{site.location.address}</p>
          <p className="mt-1">
            {site.location.city}, {site.location.country}
          </p>
        </div>

        <div>
          <p className="font-semibold" style={{ color: "var(--color-text)" }}>
            Quick Links
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href="/#events" className="hover:underline">
                Events
              </a>
            </li>
            <li>
              <a href="/#vision" className="hover:underline">
                Vision
              </a>
            </li>
            <li>
              <a href="/#live-stream" className="hover:underline">
                Live Stream
              </a>
            </li>
            <li>
              <a href="/ministries" className="hover:underline">
                Ministries
              </a>
            </li>
            <li>
              <a href="/about-us" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="/#footer" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-semibold" style={{ color: "var(--color-text)" }}>
            Connect With Us
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={site.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="rounded-lg border p-2.5 transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-lg border p-2.5 transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={site.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="rounded-lg border p-2.5 transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </a>
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-lg border p-2.5 transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div
        className="mx-auto mt-10 flex max-w-6xl flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
        style={{ borderColor: "var(--color-border)" }}
      >
        <p className="text-xs">
          © {new Date().getFullYear()} {site.siteName}. All rights reserved.
        </p>
        <a
          href={site.socials.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg px-5 py-2.5 text-sm font-semibold transition hover:opacity-90"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-on-primary)",
          }}
        >
          Contact Us
        </a>
      </div>
    </footer>
  );
}
