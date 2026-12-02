import type { Service } from "./site-data";

export const PLAN_DAYS = ["Today", "Tomorrow", "This week"] as const;
export const PLAN_WINDOWS = ["Morning", "Afternoon", "Evening"] as const;

export type PlanDay = (typeof PLAN_DAYS)[number];
export type PlanWindow = (typeof PLAN_WINDOWS)[number];

export function createCareNote(service: Service, day: PlanDay, time: PlanWindow) {
  const setting = service.setting === "Home" ? "At home" : "At the pharmacy in Sanagau";
  const arrangement = service.planning === "appointment" ? "Appointment required: Yes" : "Arrangement: Confirm availability with the team";

  return [
    "Two Brothers Healthcare — personal care note",
    `Service: ${service.title}`,
    `Preferred day: ${day}`,
    `Preferred time: ${time}`,
    `Care setting: ${setting}`,
    arrangement,
    "Location: Sanagau, Lalitpur",
    "This note is not a confirmed appointment.",
  ].join("\n");
}
