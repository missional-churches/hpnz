// Helper functions for parsing, filtering, and linking church events

export interface ChurchEvent {
  slug: string;
  day: string;
  month: string;
  year: string;
  title: string;
  location: string;
  time: string;
  description: string;
}

const MONTH_INDEX: Record<string, number> = {
  JAN: 0,
  FEB: 1,
  MAR: 2,
  APR: 3,
  MAY: 4,
  JUN: 5,
  JUL: 6,
  AUG: 7,
  SEP: 8,
  OCT: 9,
  NOV: 10,
  DEC: 11,
};

// Convert an event's day, month, and year into a local Date object
export function getEventDate(event: ChurchEvent): Date {
  const monthIdx = MONTH_INDEX[event.month.toUpperCase()] ?? 0;
  return new Date(Number(event.year), monthIdx, Number(event.day));
}

// Format the event date as dd-mm-yyyy for deep links (e.g. "27-12-2026")
export function getEventDateSlug(event: ChurchEvent): string {
  const monthIdx = MONTH_INDEX[event.month.toUpperCase()] ?? 0;
  const dd = event.day.padStart(2, "0");
  const mm = String(monthIdx + 1).padStart(2, "0");
  return `${dd}-${mm}-${event.year}`;
}

// Return how many hours have passed since the event date started
export function getEventAgeHours(
  event: ChurchEvent,
  now: Date = new Date(),
): number {
  const eventDate = getEventDate(event);
  return (now.getTime() - eventDate.getTime()) / (1000 * 60 * 60);
}

// Events passed by 24 hours (up to 48 hours) are greyed out
export function isEventGreyedOut(
  event: ChurchEvent,
  now: Date = new Date(),
): boolean {
  const ageHours = getEventAgeHours(event, now);
  return ageHours >= 24 && ageHours < 48;
}

// Events passed by 2 days (48 hours or more) are hidden
export function isEventHidden(
  event: ChurchEvent,
  now: Date = new Date(),
): boolean {
  return getEventAgeHours(event, now) >= 48;
}

// Check if an event falls within the next 2 weeks (14 days)
export function isWithinTwoWeeks(
  event: ChurchEvent,
  now: Date = new Date(),
): boolean {
  if (isEventHidden(event, now)) return false;
  const twoWeeksFromNow = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
  return getEventDate(event) <= twoWeeksFromNow;
}

// Get the current date and time parts in New Zealand (Pacific/Auckland)
function getNZDateParts(now: Date) {
  const formatter = new Intl.DateTimeFormat("en-NZ", {
    timeZone: "Pacific/Auckland",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  return {
    year: get("year"),
    monthIdx: get("month") - 1,
    day: get("day"),
    hour: get("hour") % 24,
    minute: get("minute"),
  };
}

// Parse a 12-hour time string (e.g. "8:00 PM") into 24-hour { hour, minute }
function parseTime12h(
  timeStr: string,
): { hour: number; minute: number } | null {
  const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  return { hour, minute };
}

// Check if an event is happening today in NZ time, or within 8 hours of start
// time when no end time is specified
export function isEventTodayInNZ(
  event: ChurchEvent,
  now: Date = new Date(),
): boolean {
  const nz = getNZDateParts(now);
  const eventYear = Number(event.year);
  const eventMonthIdx = MONTH_INDEX[event.month.toUpperCase()] ?? 0;
  const eventDay = Number(event.day);

  // Highlight all day on the event's calendar date in NZ time
  if (
    nz.year === eventYear &&
    nz.monthIdx === eventMonthIdx &&
    nz.day === eventDay
  ) {
    return true;
  }

  // If no end time is specified, keep highlighted for 8 hours after start time
  const hasEndTime = /[–-]\s*\d{1,2}:\d{2}\s*(AM|PM)/i.test(event.time);
  if (!hasEndTime) {
    const startTime = parseTime12h(event.time);
    if (startTime) {
      const startMs = Date.UTC(
        eventYear,
        eventMonthIdx,
        eventDay,
        startTime.hour,
        startTime.minute,
      );
      const nzNowMs = Date.UTC(
        nz.year,
        nz.monthIdx,
        nz.day,
        nz.hour,
        nz.minute,
      );
      const hoursSinceStart = (nzNowMs - startMs) / (1000 * 60 * 60);
      if (hoursSinceStart >= 0 && hoursSinceStart <= 8) {
        return true;
      }
    }
  }

  return false;
}
