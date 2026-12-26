import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import site from "../../data/site.json";

// Displays the church vision, scripture, and a link to the About Us page
export function VisionSection() {
  return (
    <section
      id="vision"
      className="relative px-4 py-24 text-center"
      style={{
        background:
          "linear-gradient(to bottom, var(--color-bg) 0%, var(--color-surface) 22%, var(--color-surface) 78%, var(--color-bg) 100%)",
      }}
    >
      <div className="mx-auto max-w-3xl">
        <p
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--color-primary)" }}
        >
          {site.shortName}
        </p>
        <h2
          className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: "var(--color-text)" }}
        >
          {site.vision.heading}
        </h2>
        <p
          className="mt-6 text-lg leading-relaxed sm:text-xl"
          style={{ color: "var(--color-text-muted)" }}
        >
          {site.vision.text}
        </p>
        {site.vision.scripture && (
          <p
            className="mt-4 text-sm italic"
            style={{ color: "var(--color-text-muted)" }}
          >
            “{site.vision.scripture.text}” — {site.vision.scripture.reference}
          </p>
        )}
        <div className="mt-8">
          <Link
            to="/about-us"
            className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--color-on-primary)",
            }}
          >
            <span>Read Our Mission &amp; Vision</span>
            <FontAwesomeIcon
              icon={faArrowRight}
              className="h-3.5 w-3.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
