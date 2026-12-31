import { useEffect, useMemo, useState } from "react";
import {
  CONTRIBUTIONS_URL,
  GITHUB_PROFILE,
  makeCalendar,
  parseActivity,
} from "../services/github-activity.mjs";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

function describeDay(cell) {
  if (!cell) return "";
  const date = dateFormat.format(new Date(cell.date));
  if (!cell.contribution) return `No data available for ${date}`;
  const { count } = cell.contribution;
  return `${count} contribution${count === 1 ? "" : "s"} on ${date}`;
}

export default function Activity() {
  const [data, setData] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    setError(false);
    async function load() {
      try {
        const response = await fetch(CONTRIBUTIONS_URL, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Contribution request failed");
        const activity = parseActivity(await response.json());
        if (cancelled) return;
        setData(activity);
        setYear((current) =>
          activity.years.includes(current) ? current : activity.years[0],
        );
      } catch {
        if (!cancelled) setError(true);
      } finally {
        window.clearTimeout(timeout);
      }
    }
    load();
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  const calendar = useMemo(
    () => (data ? makeCalendar(year, data.days) : null),
    [data, year],
  );
  const activeCell = selected === null ? null : calendar?.cells[selected];
  const total = data?.totals.get(year);

  function moveSelection(event) {
    if (!calendar) return;
    const offsets = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const first = calendar.cells.findIndex((cell) => cell !== null);
    const last = calendar.cells.findLastIndex((cell) => cell !== null);
    const next = Math.max(
      first,
      Math.min(last, (selected ?? first) + offsets[event.key]),
    );
    setSelected(next);
    event.currentTarget
      .querySelector(`[data-index="${next}"]`)
      ?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "instant",
      });
  }

  return (
    <section className="page-section activity" aria-labelledby="activity-title">
      <div className="section-heading">
        <h2
          id="activity-title"
          className="activity-title"
          data-reveal="heading"
          aria-label="GitHub activity"
        >
          <span className="social-icon social-icon-github" aria-hidden="true" />
          GitHub
        </h2>
        <div className="activity-controls">
          {data && calendar && (
            <label className="activity-year">
              Year
              <select
                value={year}
                onChange={(event) => {
                  setYear(Number(event.target.value));
                  setSelected(null);
                }}
              >
                {data.years.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          )}
          <a
            className="text-link"
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
          >
            Profile ↗
          </a>
        </div>
      </div>
      {data && calendar ? (
        <>
          <div
            className="activity-scroll"
            data-reveal="item"
            role="group"
            tabIndex={0}
            aria-label="Daily contributions. Use the arrow keys to explore dates."
            onFocus={() => {
              if (selected === null) {
                setSelected(calendar.cells.findIndex((cell) => cell !== null));
              }
            }}
            onKeyDown={moveSelection}
            onPointerLeave={(event) => {
              if (document.activeElement !== event.currentTarget) {
                setSelected(null);
              }
            }}
            onBlur={() => setSelected(null)}
          >
            <div
              className="activity-chart"
              style={{ "--weeks": calendar.weeks }}
            >
              <div className="activity-months" aria-hidden="true">
                {calendar.months.map(({ label, column }) => (
                  <span key={label} style={{ gridColumn: column }}>
                    {label}
                  </span>
                ))}
              </div>
              <div className="activity-weekdays" aria-hidden="true">
                <span style={{ gridRow: 2 }}>Mon</span>
                <span style={{ gridRow: 4 }}>Wed</span>
                <span style={{ gridRow: 6 }}>Fri</span>
              </div>
              <div className="activity-cells" aria-hidden="true">
                {calendar.cells.map((cell, index) => (
                  <span
                    key={index}
                    className="activity-cell"
                    data-index={index}
                    data-level={cell?.contribution?.level}
                    data-selected={selected === index && cell !== null}
                    title={describeDay(cell) || undefined}
                    onPointerEnter={cell ? () => setSelected(index) : undefined}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="activity-caption">
            <span role="status">
              {activeCell
                ? describeDay(activeCell)
                : total === undefined
                  ? "Contribution history"
                  : `${total.toLocaleString("en-US")} contributions in ${year}`}
            </span>
            <span
              className="activity-legend"
              aria-label="Contribution intensity from less to more"
            >
              Less
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className="activity-cell"
                  data-level={level}
                  aria-hidden="true"
                />
              ))}
              More
            </span>
          </div>
        </>
      ) : (
        <div className="activity-placeholder" data-reveal="item">
          {error ? (
            <>
              <p>GitHub activity is temporarily unavailable.</p>
              <button
                type="button"
                className="text-link"
                onClick={() => setAttempt((value) => value + 1)}
              >
                Try again
              </button>
            </>
          ) : (
            <p role="status">Loading GitHub activity…</p>
          )}
        </div>
      )}
    </section>
  );
}
