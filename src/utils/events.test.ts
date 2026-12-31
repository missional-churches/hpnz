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
  it("returns false more than 4 hours before start time in NZ time", () => {
    // 8:00 PM NZDT on Dec 31 - 4h 01m = 3:59 PM NZDT (2026-12-31T02:59:00Z)
    const before4h = new Date("2026-12-31T02:59:00Z");
    expect(isEventTodayInNZ(baseEvent, before4h)).toBe(false);
  });

  it("returns true from 4 hours before to 8 hours after start time in NZ time", () => {
    // 8:00 PM NZDT on Dec 31 - 4h 00m = 4:00 PM NZDT (2026-12-31T03:00:00Z)
    const atMinus4h = new Date("2026-12-31T03:00:00Z");
    expect(isEventTodayInNZ(baseEvent, atMinus4h)).toBe(true);

    // 8:00 PM NZDT on Dec 31 + 7h 59m = 3:59 AM NZDT on Jan 1 (2026-12-31T14:59:00Z)
    const within8h = new Date("2026-12-31T14:59:00Z");
    expect(isEventTodayInNZ(baseEvent, within8h)).toBe(true);
  });

  it("returns false more than 8 hours after start time in NZ time", () => {
    // 8:00 PM NZDT on Dec 31 + 8h 01m = 4:01 AM NZDT on Jan 1 (2026-12-31T15:01:00Z)
    const after8h = new Date("2026-12-31T15:01:00Z");
    expect(isEventTodayInNZ(baseEvent, after8h)).toBe(false);
  });
});
