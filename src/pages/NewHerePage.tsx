import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faClock,
  faHandsPraying,
  faLocationDot,
  faMapLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";

// Dedicated New Here page for first-time visitors, linking to the shared Contact Us form
export function NewHerePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 animate-fade-up">
        <div className="max-w-2xl">
          <p
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-primary)" }}
          >
            Welcome to {site.shortName}
          </p>
          <h1
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--color-text)" }}
          >
            New Here? We&apos;d Love to Meet You
          </h1>
          <p
            className="mt-3 text-base leading-relaxed"
            style={{ color: "var(--color-text-muted)" }}
          >
            Whether you are new to Hamilton or looking for a welcoming church
            family, you are always welcome at Hamilton Pentecostal Church.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div
            className="rounded-2xl border p-6 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <FontAwesomeIcon
              icon={faHandsPraying}
              className="h-6 w-6"
              style={{ color: "var(--color-primary)" }}
              aria-hidden="true"
            />
            <h2
              className="mt-4 text-lg font-bold"
              style={{ color: "var(--color-text)" }}
            >
              Malayalam Worship
            </h2>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: "var(--color-text-muted)" }}
            >
              Our Sunday service features heartfelt Malayalam worship, prayer,
              and Spirit-led teaching from God&apos;s Word. Established in 2016,
              we are one of the oldest Malayalam-speaking Pentecostal churches
              in Hamilton.
            </p>
          </div>

          <div
            className="rounded-2xl border p-6 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <FontAwesomeIcon
              icon={faClock}
              className="h-6 w-6"
              style={{ color: "var(--color-primary)" }}
              aria-hidden="true"
            />
            <h2
              className="mt-4 text-lg font-bold"
              style={{ color: "var(--color-text)" }}
            >
              Sunday Times
            </h2>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: "var(--color-text-muted)" }}
            >
              <strong>Sunday School:</strong> Every Sunday at 9:15 AM
              <br />
              <strong>Sunday Service:</strong> Every Sunday at 10:30 AM
              <br />
              (9:00 AM – 1:00 PM)
            </p>
          </div>

          <div
            className="rounded-2xl border p-6 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <FontAwesomeIcon
              icon={faLocationDot}
              className="h-6 w-6"
              style={{ color: "var(--color-primary)" }}
              aria-hidden="true"
            />
            <h2
              className="mt-4 text-lg font-bold"
              style={{ color: "var(--color-text)" }}
            >
              Where to Find Us
            </h2>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: "var(--color-text-muted)" }}
            >
              {site.location.address}
            </p>
          </div>
        </div>

        <div
          className="mt-12 rounded-2xl border p-8 text-center shadow-sm"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
          }}
        >
          <h2
            className="text-2xl font-bold"
            style={{ color: "var(--color-text)" }}
          >
            Planning Your First Visit?
          </h2>
          <p
            className="mx-auto mt-2 max-w-xl text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            Let us know you&apos;re coming or send us any questions using our
            contact form.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact-us#contact-form-heading"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition hover:opacity-90"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-on-primary)",
              }}
            >
              <span>Let Us Know You&apos;re Coming</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href={site.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-text)",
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
      </main>

      <Footer />
    </div>
  );
}
