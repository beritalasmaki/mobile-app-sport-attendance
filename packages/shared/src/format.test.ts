import { describe, expect, it } from "vitest";
import { formatEventTime, relativeDay } from "./format";

describe("formatEventTime", () => {
  it("formats weekday, date and time range in Finnish", () => {
    expect(formatEventTime("2026-05-18T17:30:00", "2026-05-18T19:00:00")).toBe("Ma 18.5. • klo 17:30–19:00");
  });
});
describe("relativeDay", () => {
  const now = new Date("2026-05-18T09:00:00");
  it("says Tänään for the same day", () => expect(relativeDay("2026-05-18T17:30:00", now)).toBe("Tänään"));
  it("says Huomenna for the next day", () => expect(relativeDay("2026-05-19T17:30:00", now)).toBe("Huomenna"));
  it("falls back to the weekday", () => expect(relativeDay("2026-05-21T17:30:00", now)).toBe("To"));
});
