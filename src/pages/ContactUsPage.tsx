import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faClock,
  faEnvelope,
  faLocationDot,
  faMapLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";

// Displays the Contact Us page with office/worship contacts, meeting schedule, and Google Maps navigation
export function ContactUsPage() {
  const { office, sundayWorship, meetings } = site.contact;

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
                <a href={`mailto:${office.email}`} className="hover:underline">
                  {office.email}
                </a>
              </p>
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

        {/* Church Meetings Schedule & Map */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div
            className="rounded-2xl border p-6 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="flex items-center gap-2">
              <FontAwesomeIcon
                icon={faCalendarDays}
                className="h-5 w-5"
                style={{ color: "var(--color-primary)" }}
                aria-hidden="true"
              />
              <h2
                className="text-xl font-bold"
                style={{ color: "var(--color-text)" }}
              >
                Our Church Meetings
              </h2>
            </div>
            <p
              className="mt-2 text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              We warmly invite you to join us in fellowship, prayer, and the
              Word of God through our regular church meetings.
            </p>
            <ul
              className="mt-5 divide-y"
              style={{ borderColor: "var(--color-border)" }}
            >
              {meetings.map((meeting) => (
                <li
                  key={meeting.name}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <span
                    className="font-semibold"
                    style={{ color: "var(--color-text)" }}
                  >
                    {meeting.name}
                  </span>
                  <span style={{ color: "var(--color-text-muted)" }}>
                    {meeting.schedule}
                  </span>
                </li>
              ))}
            </ul>
          </div>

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
