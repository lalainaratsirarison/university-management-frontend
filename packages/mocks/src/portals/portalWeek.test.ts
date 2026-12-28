import { expect, it } from "vitest";
import { defaultWeek } from "./portalWeek";

it.each([
  [["2026-09-07"], "2026-09-10", "2026-09-07"],
  [["2026-09-07"], "2026-12-28", "2026-09-07"],
  [["2026-09-07", "2027-01-11"], "2026-12-28", "2027-01-11"],
  [[], "2026-12-28", "2026-12-28"],
])("choisit la semaine utile parmi %j le %s", (dates, day, expected) => {
  expect(defaultWeek(dates, day)).toBe(expected);
});
