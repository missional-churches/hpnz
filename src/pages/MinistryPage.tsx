import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCalendarDays,
  faCircleCheck,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";

type MinistryKey = keyof typeof site.ministries;

export function MinistryPage({ ministryKey }: { ministryKey: MinistryKey }) {
  const ministry = site.ministries[ministryKey];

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
          {ministry.image && (
            <img
              src={ministry.image}
              alt={ministry.title}
              className="absolute inset-0 h-full w-full object-cover opacity-40"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.15) 55%, var(--color-bg) 100%)",
            }}
          />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
              {site.shortName}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight drop-shadow-sm sm:text-5xl">
              {ministry.title}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base opacity-95 drop-shadow-sm sm:text-lg">
              {ministry.tagline}
            </p>
          </div>
        </section>

        <section className="relative z-10 mx-auto -mt-12 max-w-4xl px-4 pb-16">
          <Link
            to="/ministries"
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
            style={{ color: "var(--color-primary)" }}
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              className="h-3.5 w-3.5"
              aria-hidden="true"
            />
            All Ministries
          </Link>

          <div
            className="mt-6 rounded-2xl border p-8 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div
              className="grid gap-4 border-b pb-6 sm:grid-cols-2"
              style={{ borderColor: "var(--color-border)" }}
            >
              <p
                className="flex items-start gap-2.5 text-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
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
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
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
              className="mt-6 text-base leading-relaxed"
              style={{ color: "var(--color-text)" }}
            >
              {ministry.description}
            </p>

            <ul className="mt-6 space-y-3">
              {ministry.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm sm:text-base"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="mt-1 h-4 w-4 shrink-0"
                    style={{ color: "var(--color-primary)" }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Kids Ministry: Memory Verse of the Week & Lessons by Age Group */}
            {"weeklyMemoryVerse" in ministry && ministry.weeklyMemoryVerse && (
              <div
                className="mt-8 rounded-xl border p-5"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderColor: "var(--color-border)",
                }}
              >
                <p
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "var(--color-primary)" }}
                >
                  Memory Verse of the Week
                </p>
                <p
                  className="mt-2 text-base font-medium italic"
                  style={{ color: "var(--color-text)" }}
                >
                  “{ministry.weeklyMemoryVerse.text}”
                </p>
                <p
                  className="mt-1 text-xs font-semibold"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  — {ministry.weeklyMemoryVerse.reference}
                </p>
              </div>
            )}

            {"weeklyLessonsByAge" in ministry &&
              Array.isArray(ministry.weeklyLessonsByAge) && (
                <div className="mt-8">
                  <h2
                    className="text-lg font-bold"
                    style={{ color: "var(--color-text)" }}
                  >
                    This Week&apos;s Lessons by Age Group
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {ministry.weeklyLessonsByAge.map((lesson) => (
                      <div
                        key={lesson.ageGroup}
                        className="rounded-xl border p-4"
                        style={{
                          backgroundColor: "var(--color-bg)",
                          borderColor: "var(--color-border)",
                        }}
                      >
                        <p
                          className="text-xs font-semibold uppercase tracking-wide"
                          style={{ color: "var(--color-primary)" }}
                        >
                          {lesson.ageGroup}
                        </p>
                        <p
                          className="mt-1.5 text-sm font-bold"
                          style={{ color: "var(--color-text)" }}
                        >
                          {lesson.title}
                        </p>
                        <p
                          className="mt-1 text-xs leading-relaxed"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          {lesson.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            <div className="mt-8">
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
                {ministryKey === "seniors"
                  ? "Request a Home or Sick Visit"
                  : "Get Connected"}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
