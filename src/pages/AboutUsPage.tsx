import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBookOpen,
  faCircleCheck,
  faCompass,
  faEye,
  faHandshake,
  faShieldHalved,
  faUser,
  faUserCheck,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";

const SECTION_LINKS = [
  { href: "#our-story", label: "Our Story" },
  { href: "#our-mission", label: "Our Mission" },
  { href: "#our-vision", label: "Our Vision" },
  { href: "#our-pastor", label: "Our Pastor" },
  { href: "#leadership-team", label: "Leadership Team" },
];

type LeaderEntry = {
  role: string;
  name: string;
};

function LeaderCard({ leader, index }: { leader: LeaderEntry; index: number }) {
  const hasName = leader.name.trim().length > 0;

  return (
    <div
      key={`${leader.role}-${index}`}
      className="flex items-start gap-3.5 rounded-xl border p-5 transition hover:shadow-sm"
      style={{
        backgroundColor: "var(--color-bg)",
        borderColor: "var(--color-border)",
        borderStyle: hasName ? "solid" : "dashed",
      }}
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: "var(--color-surface)",
          color: hasName ? "var(--color-primary)" : "var(--color-text-muted)",
          border: "1px solid var(--color-border)",
        }}
        aria-hidden="true"
      >
        <FontAwesomeIcon icon={faUser} className="h-4 w-4" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--color-primary)" }}
        >
          {leader.role}
        </p>
        <p
          className={`mt-1 text-base ${hasName ? "font-semibold" : "italic"}`}
          style={{
            color: hasName ? "var(--color-text)" : "var(--color-text-muted)",
          }}
        >
          {hasName ? leader.name : "Name coming soon"}
        </p>
      </div>
    </div>
  );
}

export function AboutUsPage() {
  const { about } = site;
  const { story, mission, vision, leadership } = about;
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1" style={{ backgroundColor: "var(--color-bg)" }}>
        {/* Hero Header */}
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
                "linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.12) 60%, var(--color-bg) 100%)",
            }}
          />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
              {site.shortName}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight drop-shadow-sm sm:text-5xl">
              {about.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed opacity-95 drop-shadow-sm sm:text-lg">
              {about.subtitle}
            </p>
          </div>
        </section>

        <div className="relative z-10 mx-auto -mt-12 max-w-5xl space-y-10 px-4 pb-20">
          {/* Top Navigation Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium hover:underline"
              style={{ color: "var(--color-primary)" }}
            >
              <FontAwesomeIcon
                icon={faArrowLeft}
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />{" "}
              Back to Home
            </Link>

            <nav
              aria-label="About Us sections"
              className="flex flex-wrap gap-2"
            >
              {SECTION_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition hover:opacity-80"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text)",
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Our Story */}
          <section
            id="our-story"
            className="scroll-mt-24 rounded-2xl border p-8 shadow-sm sm:p-10"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <FontAwesomeIcon
                icon={faBookOpen}
                aria-hidden="true"
                className="h-5 w-5 shrink-0"
                style={{ color: "var(--color-primary)" }}
              />
              <h2
                className="text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: "var(--color-text)" }}
              >
                {story.heading}
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              {story.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote
              className="mt-8 rounded-xl p-5"
              style={{ backgroundColor: "var(--color-bg)" }}
            >
              <p
                className="text-base italic leading-relaxed"
                style={{ color: "var(--color-text)" }}
              >
                “{story.scripture.text}”
              </p>
              <footer
                className="mt-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--color-primary)" }}
              >
                — {story.scripture.reference}
              </footer>
            </blockquote>
          </section>

          {/* Our Mission & Our Vision */}
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Our Mission */}
            <section
              id="our-mission"
              className="flex scroll-mt-24 flex-col justify-between rounded-2xl border p-8 shadow-sm"
              style={{
                backgroundColor: "var(--color-surface)",
                borderColor: "var(--color-border)",
              }}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <FontAwesomeIcon
                    icon={faCompass}
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0"
                    style={{ color: "var(--color-primary)" }}
                  />
                  <h2
                    className="text-2xl font-bold tracking-tight"
                    style={{ color: "var(--color-text)" }}
                  >
                    {mission.heading}
                  </h2>
                </div>

                <p
                  className="mt-4 text-base leading-relaxed"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {mission.intro}
                </p>

                <ul className="mt-5 space-y-3">
                  {mission.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed sm:text-base"
                      style={{ color: "var(--color-text)" }}
                    >
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0"
                        style={{ color: "var(--color-primary)" }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <blockquote
                className="mt-8 rounded-xl p-4"
                style={{ backgroundColor: "var(--color-bg)" }}
              >
                <p
                  className="text-sm italic leading-relaxed sm:text-base"
                  style={{ color: "var(--color-text)" }}
                >
                  “{mission.scripture.text}”
                </p>
                <footer
                  className="mt-1.5 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-primary)" }}
                >
                  — {mission.scripture.reference}
                </footer>
              </blockquote>
            </section>

            {/* Our Vision */}
            <section
              id="our-vision"
              className="flex scroll-mt-24 flex-col justify-between rounded-2xl border p-8 shadow-sm"
              style={{
                backgroundColor: "var(--color-surface)",
                borderColor: "var(--color-border)",
              }}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <FontAwesomeIcon
                    icon={faEye}
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0"
                    style={{ color: "var(--color-primary)" }}
                  />
                  <h2
                    className="text-2xl font-bold tracking-tight"
                    style={{ color: "var(--color-text)" }}
                  >
                    {vision.heading}
                  </h2>
                </div>

                <p
                  className="mt-6 text-xl font-semibold leading-snug sm:text-2xl"
                  style={{ color: "var(--color-text)" }}
                >
                  {vision.statement}
                </p>

                <p
                  className="mt-5 text-base leading-relaxed"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {vision.supportingText}
                </p>
              </div>

              <blockquote
                className="mt-8 rounded-xl p-4"
                style={{ backgroundColor: "var(--color-bg)" }}
              >
                <p
                  className="text-sm italic leading-relaxed sm:text-base"
                  style={{ color: "var(--color-text)" }}
                >
                  “{vision.scripture.text}”
                </p>
                <footer
                  className="mt-1.5 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-primary)" }}
                >
                  — {vision.scripture.reference}
                </footer>
              </blockquote>
            </section>
          </div>

          {/* Our Pastor */}
          <section
            id="our-pastor"
            className="scroll-mt-24 overflow-hidden rounded-2xl border shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="grid items-center gap-0 md:grid-cols-12">
              <div
                className="relative aspect-[4/3] w-full overflow-hidden md:col-span-5 md:h-full md:min-h-[320px] md:aspect-auto"
                style={{ backgroundColor: "var(--color-bg)" }}
              >
                {!imageError && leadership.pastor.image ? (
                  <img
                    src={leadership.pastor.image}
                    alt={leadership.pastor.imageAlt}
                    className="h-full w-full object-cover object-top"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div
                    className="flex h-full min-h-[240px] items-center justify-center"
                    style={{ color: "var(--color-primary)" }}
                  >
                    <FontAwesomeIcon
                      icon={faUserCheck}
                      className="text-6xl opacity-60"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>

              <div className="p-8 sm:p-10 md:col-span-7">
                <div className="flex items-center gap-2.5">
                  <FontAwesomeIcon
                    icon={faUserCheck}
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0"
                    style={{ color: "var(--color-primary)" }}
                  />
                  <h2
                    className="text-2xl font-bold tracking-tight sm:text-3xl"
                    style={{ color: "var(--color-text)" }}
                  >
                    {leadership.pastor.heading}
                  </h2>
                </div>

                <p
                  className="mt-5 text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "var(--color-primary)" }}
                >
                  {leadership.pastor.role}
                </p>
                <h3
                  className="mt-1 text-2xl font-bold"
                  style={{ color: "var(--color-text)" }}
                >
                  {leadership.pastor.name}
                </h3>
                <p
                  className="mt-4 text-base leading-relaxed"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {leadership.pastor.bio}
                </p>
              </div>
            </div>
          </section>

          {/* Leadership Team */}
          <section
            id="leadership-team"
            className="scroll-mt-24 space-y-8 rounded-2xl border p-8 shadow-sm sm:p-10"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div>
              <div className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faUsers}
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                />
                <h2
                  className="text-2xl font-bold tracking-tight sm:text-3xl"
                  style={{ color: "var(--color-text)" }}
                >
                  {leadership.heading}
                </h2>
              </div>
              <p
                className="mt-3 max-w-2xl text-base leading-relaxed"
                style={{ color: "var(--color-text-muted)" }}
              >
                {leadership.intro}
              </p>
            </div>

            {/* Church Elders */}
            <div>
              <h3
                className="flex items-center gap-2 text-lg font-bold"
                style={{ color: "var(--color-text)" }}
              >
                <FontAwesomeIcon
                  icon={faHandshake}
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                />
                Our Church Elders
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {leadership.elders.map((elder, idx) => (
                  <LeaderCard key={`elder-${idx}`} leader={elder} index={idx} />
                ))}
              </div>
            </div>

            {/* HPC Incorporated Society Executives */}
            <div
              className="border-t pt-8"
              style={{ borderColor: "var(--color-border)" }}
            >
              <h3
                className="flex items-center gap-2 text-lg font-bold"
                style={{ color: "var(--color-text)" }}
              >
                <FontAwesomeIcon
                  icon={faShieldHalved}
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                />
                HPC Incorporated Society Executives
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {leadership.executives.map((exec, idx) => (
                  <LeaderCard key={`exec-${idx}`} leader={exec} index={idx} />
                ))}
              </div>
            </div>

            {/* Ministry & Other Leaders */}
            <div
              className="border-t pt-8"
              style={{ borderColor: "var(--color-border)" }}
            >
              <h3
                className="flex items-center gap-2 text-lg font-bold"
                style={{ color: "var(--color-text)" }}
              >
                <FontAwesomeIcon
                  icon={faUsers}
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                />
                Ministry &amp; Other Leaders
              </h3>
              <p
                className="mt-1.5 text-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                Dedicated servants supporting each ministry of our church family
                — leader names will be updated here soon.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {leadership.otherLeaders.map((leader, idx) => (
                  <LeaderCard
                    key={`other-${idx}`}
                    leader={leader}
                    index={idx}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Warm Closing Invitation */}
          <section
            className="rounded-2xl border p-8 text-center shadow-sm sm:p-10"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ color: "var(--color-text)" }}
            >
              You Are Always Welcome Here
            </h2>
            <p
              className="mx-auto mt-3 max-w-xl text-base leading-relaxed"
              style={{ color: "var(--color-text-muted)" }}
            >
              Whether you are exploring faith for the first time or looking for
              a church family to call home, we would love to welcome you this
              Sunday.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="/#footer"
                className="rounded-lg px-5 py-2.5 text-sm font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "var(--color-on-primary)",
                }}
              >
                Plan a Visit
              </a>
              <Link
                to="/ministries"
                className="rounded-lg border px-5 py-2.5 text-sm font-semibold transition hover:opacity-80"
                style={{
                  borderColor: "var(--color-border)",
                  color: "var(--color-text)",
                  backgroundColor: "var(--color-bg)",
                }}
              >
                Explore Ministries
              </Link>
            </div>
          </section>

          {/* Charity Registration */}
          <section
            id="charity-registration"
            className="rounded-2xl border p-8 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <dl className="grid gap-6 sm:grid-cols-3">
              <div>
                <dt
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Legal name of the Charity:
                </dt>
                <dd
                  className="mt-1 text-base font-semibold"
                  style={{ color: "var(--color-text)" }}
                >
                  Hamilton Pentecostal Church Incorporated
                </dd>
              </div>
              <div>
                <dt
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Registration number:
                </dt>
                <dd
                  className="mt-1 text-base font-semibold"
                  style={{ color: "var(--color-text)" }}
                >
                  CC53103
                </dd>
              </div>
              <div>
                <dt
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  NZBN number:
                </dt>
                <dd
                  className="mt-1 text-base font-semibold"
                  style={{ color: "var(--color-text)" }}
                >
                  9429043315567
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
