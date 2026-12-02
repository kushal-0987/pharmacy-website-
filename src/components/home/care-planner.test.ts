import { describe, expect, it } from "vitest";
import { createCareNote } from "./care-planner";
import { SERVICES } from "./site-data";

describe("createCareNote", () => {
  it("formats a plain care summary without inventing contact details", () => {
    const note = createCareNote(SERVICES[0]!, "Tomorrow", "Morning");
    expect(note).toContain("Doctor Home Visits");
    expect(note).toContain("Preferred day: Tomorrow");
    expect(note).toContain("Preferred time: Morning");
    expect(note).toContain("Care setting: At home");
    expect(note).toContain("Sanagau, Lalitpur");
    expect(note).toContain("not a confirmed appointment");
  });
});
