const DAY = 86400000;

export const GITHUB_PROFILE = "https://github.com/palimi742";
export const CONTRIBUTIONS_URL =
  "https://github-contributions-api.jogruber.de/v4/palimi742?y=all";

export function parseActivity(payload) {
  if (!Array.isArray(payload?.contributions)) {
    throw new Error("Invalid contribution data");
  }

  const days = new Map();
  const totals = new Map();
  for (const entry of payload.contributions) {
    if (
      entry &&
      /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
      Number.isInteger(entry.count) &&
      entry.count >= 0 &&
      Number.isInteger(entry.level) &&
      entry.level >= 0 &&
      entry.level <= 4
    ) {
      days.set(entry.date, { count: entry.count, level: entry.level });
    }
  }
  for (const [year, count] of Object.entries(payload.total ?? {})) {
    if (/^\d{4}$/.test(year) && Number.isInteger(count) && count >= 0) {
      totals.set(Number(year), count);
    }
  }
  const years = [
    ...new Set([
      ...totals.keys(),
      ...Array.from(days.keys(), (date) => Number(date.slice(0, 4))),
    ]),
  ].sort((a, b) => b - a);
  if (!years.length) throw new Error("No contribution history available");
  return { years, days, totals };
}

export function makeCalendar(year, days) {
  const first = new Date(Date.UTC(year, 0, 1));
  const next = Date.UTC(year + 1, 0, 1);
  const start = first.getTime() - first.getUTCDay() * DAY;
  const weeks = Math.ceil((next - start) / (7 * DAY));
  const cells = Array.from({ length: weeks * 7 }, (_, index) => {
    const date = new Date(start + index * DAY);
    if (date.getUTCFullYear() !== year) return null;
    const key = date.toISOString().slice(0, 10);
    return { date: key, contribution: days.get(key) ?? null };
  });
  const months = Array.from({ length: 12 }, (_, month) => ({
    label: new Intl.DateTimeFormat("en-US", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(year, month, 1))),
    column: Math.floor((Date.UTC(year, month, 1) - start) / (7 * DAY)) + 1,
  }));
  return { cells, weeks, months };
}
