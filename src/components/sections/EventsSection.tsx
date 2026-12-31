import { useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faChevronLeft,
  faChevronRight,
  faClock,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import site from "../../data/site.json";
import {
  getEventDateSlug,
  isEventGreyedOut,
  isEventTodayInNZ,
  isWithinTwoWeeks,
} from "../../utils/events";

export function EventsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  // Only show events within the next 2 weeks (and not hidden after 2 days)
  const visibleEvents = site.events.filter((event) => isWithinTwoWeeks(event));

  const scrollByCard = (direction: number) => {
    trackRef.current?.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  return (
    <section
      id="events"
      className="px-4 py-20"
      style={{ backgroundColor: "var(--color-bg)", color: "var(--color-text)" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Upcoming Events
            </h2>
            <p
              className="mt-1 text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              Showing the next 2 weeks. Tap any event to view full details.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition hover:opacity-80"
              style={{
                borderColor: "var(--color-border)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-primary)",
              }}
            >
              <FontAwesomeIcon
                icon={faCalendarDays}
                className="h-4 w-4"
                aria-hidden="true"
              />
              All Events
            </Link>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll events left"
                className="flex h-9 w-9 items-center justify-center rounded-full border transition hover:opacity-80"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-surface)",
                }}
              >
                <FontAwesomeIcon
                  icon={faChevronLeft}
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll events right"
                className="flex h-9 w-9 items-center justify-center rounded-full border transition hover:opacity-80"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-surface)",
                }}
              >
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          style={{ scrollbarWidth: "thin" }}
        >
          {visibleEvents.map((event) => {
            const greyedOut = isEventGreyedOut(event);
            const isToday = isEventTodayInNZ(event);
            const dateSlug = getEventDateSlug(event);
            return (
              <Link
                key={event.slug}
                to={`/event/${dateSlug}`}
                className={`group flex w-80 shrink-0 snap-start flex-col rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-md ${
                  greyedOut ? "opacity-50 grayscale" : ""
                }`}
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                }}
              >
                <div
                  className="border-b pb-4"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <div
                    className="text-6xl font-extrabold leading-none tracking-tight"
                    style={{
                      color: isToday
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
                </div>

                <h3
                  className="mt-4 text-xl font-bold group-hover:underline"
                  style={{
                    color: isToday
                      ? "var(--color-event-today)"
                      : "var(--color-text)",
                  }}
                >
                  {event.title}
                </h3>

                <div
                  className="mt-3 space-y-1.5 text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <p className="flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--color-primary)" }}
                      aria-hidden="true"
                    />
                    <span>{event.location}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faClock}
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--color-primary)" }}
                      aria-hidden="true"
                    />
                    <span>{event.time}</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
