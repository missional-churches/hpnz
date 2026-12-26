import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faLocationDot,
  faMapLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import site from "../../data/site.json";

// Displays the Plan a Visit section with service times, Google Maps navigation, and an embedded map
export function PlanVisitSection() {
  return (
    <section id="plan-visit" className="mx-auto max-w-6xl px-4 py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-primary)" }}
          >
            Plan a Visit
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--color-text)" }}
          >
            Join Us This Sunday
          </h2>
          <p
            className="mt-3 text-base leading-relaxed"
            style={{ color: "var(--color-text-muted)" }}
          >
            We would love to welcome you in person. Come as you are and
            experience warm fellowship, heartfelt worship, and the Word of God.
          </p>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="mt-1 h-4 w-4 shrink-0"
                style={{ color: "var(--color-primary)" }}
                aria-hidden="true"
              />
              <div>
                <p
                  className="font-semibold"
                  style={{ color: "var(--color-text)" }}
                >
                  Location
                </p>
                <p style={{ color: "var(--color-text-muted)" }}>
                  {site.location.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FontAwesomeIcon
                icon={faClock}
                className="mt-1 h-4 w-4 shrink-0"
                style={{ color: "var(--color-primary)" }}
                aria-hidden="true"
              />
              <div>
                <p
                  className="font-semibold"
                  style={{ color: "var(--color-text)" }}
                >
                  Sunday Service Times
                </p>
                <p style={{ color: "var(--color-text-muted)" }}>
                  Sunday School: 9:15 AM • Sunday Service: 10:30 AM (9:00 AM –
                  1:00 PM)
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition hover:opacity-90"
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
            <Link
              to="/contact-us"
              className="rounded-lg border px-5 py-3 text-sm font-semibold transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-text)",
              }}
            >
              All Meeting Times &amp; Contact
            </Link>
          </div>
        </div>

        {/* Embedded Google Map for 47 Lewis Street, Glenview, Hamilton */}
        <div
          className="overflow-hidden rounded-2xl border shadow-sm"
          style={{ borderColor: "var(--color-border)" }}
        >
          <iframe
            title="Hamilton Pentecostal Church Location Map"
            src="https://www.google.com/maps?q=Waikato+Chinese+Community+Centre,+47+Lewis+Street,+Glenview,+Hamilton+3206&output=embed"
            className="h-80 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
