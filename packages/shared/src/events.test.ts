import { describe, expect, it } from "vitest";
import { createEvents, dateTile } from "./index";

describe("createEvents", () => {
  const now = new Date(2026, 10, 12, 9, 0);
  const events = createEvents(now);
  it("is sorted by start and has unique ids", () => {
    const starts = events.map((e) => e.start);
    expect([...starts].sort()).toEqual(starts);
    expect(new Set(events.map((e) => e.id)).size).toBe(events.length);
  });
  it("starts today or later and ends after it starts", () => {
    for (const e of events) {
      expect(new Date(e.start).getTime()).toBeGreaterThanOrEqual(new Date(2026, 10, 12).getTime());
      expect(new Date(e.end).getTime()).toBeGreaterThan(new Date(e.start).getTime());
    }
  });
  it("has events for every tab", () => {
    expect(events.some((e) => e.ownTeam)).toBe(true);
    expect(events.some((e) => !e.ownTeam)).toBe(true);
    expect(events.some((e) => e.rsvp === "going" || e.rsvp === "maybe")).toBe(true);
  });
});

describe("dateTile", () => {
  it("gives Finnish weekday and day", () => {
    expect(dateTile(new Date(2026, 10, 12, 17, 30).toISOString())).toEqual({ weekday: "To", day: 12 });
  });
});
