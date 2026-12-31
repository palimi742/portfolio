import { test } from "node:test";
import assert from "node:assert/strict";
import {
  makeCalendar,
  parseActivity,
} from "../src/services/github-activity.mjs";

test("parses public contribution history and lists available years", () => {
  const parsed = parseActivity({
    total: { 2025: 4, 2026: 2 },
    contributions: [
      { date: "2025-03-01", count: 4, level: 2 },
      { date: "2026-01-01", count: 2, level: 1 },
    ],
  });
  assert.deepEqual(parsed.years, [2026, 2025]);
  assert.equal(parsed.totals.get(2026), 2);
  assert.deepEqual(parsed.days.get("2025-03-01"), { count: 4, level: 2 });
});

test("distinguishes a recorded zero from missing data and outside-year cells", () => {
  const days = new Map([["2026-01-01", { count: 0, level: 0 }]]);
  const calendar = makeCalendar(2026, days);
  assert.equal(calendar.cells[0], null);
  assert.deepEqual(calendar.cells[4].contribution, { count: 0, level: 0 });
  assert.equal(calendar.cells[5].contribution, null);
  assert.equal(calendar.cells.filter(Boolean).length, 365);
});

test("includes February 29 in leap years and accommodates 54-week years", () => {
  assert.equal(makeCalendar(2024, new Map()).cells.filter(Boolean).length, 366);
  assert.equal(makeCalendar(2028, new Map()).weeks, 54);
});

test("rejects malformed API responses rather than inventing activity", () => {
  assert.throws(() => parseActivity({}));
  assert.throws(() => parseActivity({ contributions: [] }));
});
