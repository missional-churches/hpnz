import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faWhatsapp,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faMapLocationDot } from "@fortawesome/free-solid-svg-icons";
import site from "../../data/site.json";

const CURRENT_YEAR = new Date().getFullYear();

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
              <a href="/new-here" className="hover:underline">
                New Here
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
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <FontAwesomeIcon
                icon={faWhatsapp}
                className="text-lg"
                aria-hidden="true"
              />
            </a>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <FontAwesomeIcon
                icon={faInstagram}
                className="text-lg"
                aria-hidden="true"
              />
            </a>
            <a
              href={site.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <FontAwesomeIcon
                icon={faYoutube}
                className="text-lg"
                aria-hidden="true"
              />
            </a>
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <FontAwesomeIcon
                icon={faFacebookF}
                className="text-lg"
                aria-hidden="true"
              />
            </a>
            {/* Icon-only button to open the church location in Google Maps */}
            <a
              href={site.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps"
              title="Open in Google Maps"
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-primary)",
              }}
            >
              <FontAwesomeIcon
                icon={faMapLocationDot}
                className="text-lg"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      <div
        className="mx-auto mt-10 flex max-w-6xl flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
        style={{ borderColor: "var(--color-border)" }}
      >
        <p className="text-xs">
          © {CURRENT_YEAR} {site.siteName}. All rights reserved.
          <br />
          <br />
          <span style={{ color: "var(--color-text-muted)" }}>
            created with love by{" "}
            <a
              href="https://missional.eu"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              the missional company
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
