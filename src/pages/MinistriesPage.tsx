import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";

export function MinistriesPage() {
  const ministries = Object.values(site.ministries);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1" style={{ backgroundColor: "var(--color-bg)" }}>
        <section
          className="relative overflow-hidden px-4 pt-20 pb-28 text-center"
          style={{
            backgroundColor: "var(--color-primary-dark)",
            color: "var(--color-on-primary)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 60%, var(--color-bg) 100%)",
            }}
          />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
              {site.shortName}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight drop-shadow-sm sm:text-5xl">
              Our Church Ministries
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base opacity-95 drop-shadow-sm sm:text-lg">
              Growing Together in Faith, Fellowship, and Service
            </p>
          </div>
        </section>

        <section className="relative z-10 mx-auto -mt-12 max-w-5xl space-y-8 px-4 pb-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
            style={{ color: "var(--color-primary)" }}
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>

          <div className="grid gap-8">
            {ministries.map((ministry) => (
              <article
                key={ministry.slug}
                id={ministry.slug}
                className="overflow-hidden rounded-2xl border p-8 shadow-sm"
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                }}
              >
                <div className="flex flex-col gap-2">
                  <h2
                    className="text-2xl font-bold"
                    style={{ color: "var(--color-text)" }}
                  >
                    {ministry.title}
                  </h2>
                  {ministry.tagline && (
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {ministry.tagline}
                    </p>
                  )}
                </div>

                <div
                  className="mt-5 grid gap-4 border-y py-4 sm:grid-cols-2"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <p
                    className="flex items-start gap-2.5 text-sm"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--color-primary)" }}
                    />
                    <span>
                      <strong
                        className="block"
                        style={{ color: "var(--color-text)" }}
                      >
                        When
                      </strong>
                      {ministry.schedule}
                    </span>
                  </p>
                  <p
                    className="flex items-start gap-2.5 text-sm"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--color-primary)" }}
                    />
                    <span>
                      <strong
                        className="block"
                        style={{ color: "var(--color-text)" }}
                      >
                        Where
                      </strong>
                      {ministry.location}
                    </span>
                  </p>
                </div>

                <p
                  className="mt-5 text-base leading-relaxed"
                  style={{ color: "var(--color-text)" }}
                >
                  {ministry.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {ministry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{ color: "var(--color-primary)" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <a
                    href={site.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg px-5 py-2.5 text-sm font-semibold transition hover:opacity-90"
                    style={{
                      backgroundColor: "var(--color-primary)",
                      color: "var(--color-on-primary)",
                    }}
                  >
                    Get Connected
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
