import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faBookOpen,
  faChild,
  faHandHoldingHeart,
  faHandshake,
  faHeart,
  faPeopleGroup,
  faUsers,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";

const MINISTRY_ICONS: Record<string, IconDefinition> = {
  kids: faChild,
  youth: faPeopleGroup,
  womens: faHeart,
  mens: faHandshake,
  outreach: faHandHoldingHeart,
  seniors: faUsers,
  "bible-study": faBookOpen,
};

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
              Growing together in faith, fellowship, and service. Choose a
              ministry below to explore times, location, and how to connect.
            </p>
          </div>
        </section>

        <section className="relative z-10 mx-auto -mt-12 max-w-6xl space-y-8 px-4 pb-20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
            style={{ color: "var(--color-primary)" }}
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              className="h-3.5 w-3.5"
              aria-hidden="true"
            />
            Back to Home
          </Link>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((ministry) => {
              const icon = MINISTRY_ICONS[ministry.slug] ?? faUsers;
              return (
                <Link
                  key={ministry.slug}
                  to={`/${ministry.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <div
                    className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden"
                    style={{ backgroundColor: "var(--color-primary-dark)" }}
                  >
                    {ministry.image ? (
                      <>
                        <img
                          src={ministry.image}
                          alt={ministry.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.35) 100%)",
                          }}
                        />
                      </>
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
                          color: "var(--color-on-primary)",
                        }}
                      >
                        <FontAwesomeIcon
                          icon={icon}
                          className="text-4xl opacity-90 transition duration-300 group-hover:scale-110"
                          aria-hidden="true"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2
                      className="text-xl font-bold tracking-tight group-hover:underline"
                      style={{ color: "var(--color-text)" }}
                    >
                      {ministry.title}
                    </h2>
                    <p
                      className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {ministry.description}
                    </p>
                    {/* Show the ministry's Bible verse when available */}
                    {"verse" in ministry && ministry.verse && (
                      <blockquote
                        className="mt-4 border-l-2 pl-3 text-xs italic leading-relaxed"
                        style={{
                          borderColor: "var(--color-primary)",
                          color: "var(--color-text-muted)",
                        }}
                      >
                        <p>&ldquo;{ministry.verse.text}&rdquo;</p>
                        <footer
                          className="mt-1 font-semibold not-italic"
                          style={{ color: "var(--color-text)" }}
                        >
                          — {ministry.verse.reference}
                        </footer>
                      </blockquote>
                    )}
                    <span
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
                      style={{ color: "var(--color-primary)" }}
                    >
                      Learn more
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
