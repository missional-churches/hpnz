import { describe, expect, it } from "vitest";
import { type ChurchEvent, isEventTodayInNZ } from "./events";

const baseEvent: ChurchEvent = {
  slug: "test-event",
  day: "31",
  month: "DEC",
  year: "2026",
  title: "New Year's Eve",
  location: "Hamilton",
  time: "8:00 PM",
  description: "Test",
};

describe("isEventTodayInNZ", () => {
  it("returns true on the same calendar day in NZ time", () => {
    // 2026-12-31 01:00 NZDT (UTC+13) = 2026-12-30 12:00 UTC
    const now = new Date("2026-12-30T12:00:00Z");
    expect(isEventTodayInNZ(baseEvent, now)).toBe(true);
  });

  it("stays true for 8 hours after start time when no end time is specified", () => {
    // 8:00 PM NZDT on Dec 31 + 7h 59m = 3:59 AM NZDT on Jan 1 (2026-12-31T14:59:00Z)
    const within8h = new Date("2026-12-31T14:59:00Z");
    expect(isEventTodayInNZ(baseEvent, within8h)).toBe(true);

    // 8:00 PM NZDT on Dec 31 + 8h 01m = 4:01 AM NZDT on Jan 1 (2026-12-31T15:01:00Z)
    const after8h = new Date("2026-12-31T15:01:00Z");
    expect(isEventTodayInNZ(baseEvent, after8h)).toBe(false);
  });

  it("returns false the next day when an end time is specified", () => {
    const withEndTime: ChurchEvent = {
      ...baseEvent,
      time: "9:00 AM – 1:00 PM",
    };
    // 2027-01-01 01:00 NZDT = 2026-12-31T12:00:00Z
    const nextDay = new Date("2026-12-31T12:00:00Z");
    expect(isEventTodayInNZ(withEndTime, nextDay)).toBe(false);
  });
});
