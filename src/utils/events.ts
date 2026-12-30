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
