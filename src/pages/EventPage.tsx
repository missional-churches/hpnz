import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faClock,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";
import { getEventDateSlug, isEventTodayInNZ } from "../utils/events";

export function EventPage() {
  const { dateSlug, slug } = useParams();
  const lookup = dateSlug ?? slug;
  const event = site.events.find(
    (e) => getEventDateSlug(e) === lookup || e.slug === lookup,
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
        <Link
          to="/#events"
          className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
          style={{ color: "var(--color-primary)" }}
        >
          <FontAwesomeIcon
            icon={faArrowLeft}
            className="h-3.5 w-3.5"
            aria-hidden="true"
          />
          Back to Events
        </Link>

        {!event ? (
          <div className="mt-10">
            <h1 className="text-3xl font-bold">Event not found</h1>
            <p className="mt-2" style={{ color: "var(--color-text-muted)" }}>
              This event may have ended or moved.
            </p>
          </div>
        ) : (
          <article
            className="mt-8 rounded-2xl border p-8"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div
              className="text-6xl font-extrabold leading-none"
              style={{
                color: isEventTodayInNZ(event)
                  ? "var(--color-event-today)"
                  : "var(--color-primary)",
              }}
            >
              {event.day}
            </div>
            <div
              className="mt-1 text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-text-muted)" }}
            >
              {event.month} {event.year}
            </div>
            <h1
              className="mt-6 text-3xl font-bold sm:text-4xl"
              style={{
                color: isEventTodayInNZ(event)
                  ? "var(--color-event-today)"
                  : "var(--color-text)",
              }}
            >
              {event.title}
            </h1>
            <div
              className="mt-4 space-y-2 text-sm sm:text-base"
              style={{ color: "var(--color-text-muted)" }}
            >
              <p className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
                />{" "}
                {event.location}
              </p>
              <p className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faClock}
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--color-primary)" }}
                  aria-hidden="true"
                />{" "}
                {event.time}
              </p>
            </div>
            <p
              className="mt-6 leading-relaxed"
              style={{ color: "var(--color-text)" }}
            >
              {event.description}
            </p>
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
