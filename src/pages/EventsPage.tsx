import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faClock,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";
import {
  type ChurchEvent,
  getEventDate,
  getEventDateSlug,
  isEventGreyedOut,
  isEventHidden,
  isEventTodayInNZ,
} from "../utils/events";

// Group events by "MONTH YEAR" and then by week of the month (Week 1–5)
function groupEventsByMonthAndWeek(events: ChurchEvent[]) {
  const months = new Map<
    string,
    { label: string; weeks: Map<number, ChurchEvent[]> }
  >();

  for (const event of events) {
    if (isEventHidden(event)) continue;
    const date = getEventDate(event);
    const monthKey = `${event.month} ${event.year}`;
    const weekNumber = Math.ceil(date.getDate() / 7);

    if (!months.has(monthKey)) {
      months.set(monthKey, { label: monthKey, weeks: new Map() });
    }
    const monthGroup = months.get(monthKey)!;
    if (!monthGroup.weeks.has(weekNumber)) {
      monthGroup.weeks.set(weekNumber, []);
    }
    monthGroup.weeks.get(weekNumber)!.push(event);
  }

  return Array.from(months.values());
}

export function EventsPage() {
  const monthlyGroups = groupEventsByMonthAndWeek(site.events);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1" style={{ backgroundColor: "var(--color-bg)" }}>
        <section
          className="px-4 py-16 text-center"
          style={{
            backgroundColor: "var(--color-primary-dark)",
            color: "var(--color-on-primary)",
          }}
        >
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
              {site.shortName}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Church Calendar &amp; Events
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base opacity-90">
              View all upcoming services and church events organised by month
              and week.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl space-y-10 px-4 py-12">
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
            Back to Home
          </Link>

          {monthlyGroups.map((month) => (
            <div
              key={month.label}
              className="overflow-hidden rounded-2xl border shadow-sm"
              style={{
                backgroundColor: "var(--color-surface)",
                borderColor: "var(--color-border)",
              }}
            >
              <div
                className="border-b px-6 py-4"
                style={{
                  backgroundColor: "var(--color-surface-alt)",
                  borderColor: "var(--color-border)",
                }}
              >
                <h2
                  className="text-xl font-bold tracking-tight"
                  style={{ color: "var(--color-text)" }}
                >
                  {month.label}
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr
                      className="border-b text-xs font-semibold uppercase tracking-wider"
                      style={{
                        borderColor: "var(--color-border)",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      <th className="px-6 py-3">Week</th>
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Event</th>
                      <th className="px-6 py-3">Time</th>
                      <th className="px-6 py-3">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from(month.weeks.entries()).map(
                      ([weekNum, weekEvents]) =>
                        weekEvents.map((event, idx) => {
                          const greyedOut = isEventGreyedOut(event);
                          const isToday = isEventTodayInNZ(event);
                          const dateSlug = getEventDateSlug(event);
                          return (
                            <tr
                              key={event.slug}
                              className={`border-b last:border-b-0 ${
                                greyedOut ? "opacity-50 grayscale" : ""
                              }`}
                              style={{ borderColor: "var(--color-border)" }}
                            >
                              <td
                                className="whitespace-nowrap px-6 py-4 font-medium"
                                style={{ color: "var(--color-text-muted)" }}
                              >
                                {idx === 0 ? `Week ${weekNum}` : ""}
                              </td>
                              <td
                                className="whitespace-nowrap px-6 py-4 font-semibold"
                                style={{
                                  color: isToday
                                    ? "var(--color-event-today)"
                                    : "var(--color-primary)",
                                }}
                              >
                                {event.day} {event.month} {event.year}
                              </td>
                              <td className="px-6 py-4">
                                <Link
                                  to={`/event/${dateSlug}`}
                                  className="font-semibold hover:underline"
                                  style={{
                                    color: isToday
                                      ? "var(--color-event-today)"
                                      : "var(--color-text)",
                                  }}
                                >
                                  {event.title}
                                </Link>
                              </td>
                              <td
                                className="px-6 py-4"
                                style={{ color: "var(--color-text-muted)" }}
                              >
                                <span className="inline-flex items-center gap-1.5">
                                  <FontAwesomeIcon
                                    icon={faClock}
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{ color: "var(--color-primary)" }}
                                    aria-hidden="true"
                                  />
                                  {event.time}
                                </span>
                              </td>
                              <td
                                className="px-6 py-4"
                                style={{ color: "var(--color-text-muted)" }}
                              >
                                <span className="inline-flex items-center gap-1.5">
                                  <FontAwesomeIcon
                                    icon={faLocationDot}
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{ color: "var(--color-primary)" }}
                                    aria-hidden="true"
                                  />
                                  {event.location}
                                </span>
                              </td>
                            </tr>
                          );
                        }),
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
