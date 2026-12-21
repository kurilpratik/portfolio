import type { CSSProperties } from "react";
import { site } from "@/content/site";
import type { Contributions as Data } from "@/lib/github";
import { formatDate } from "@/lib/writing";

const LEVELS = [0, 1, 2, 3, 4];

const monthName = (date: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(new Date(date));

const plural = (n: number) => `${n.toLocaleString("en-GB")} contribution${n === 1 ? "" : "s"}`;

/** A year of GitHub contributions: one column per week, Sunday at the top. */
export function Contributions({ total, days }: Data) {
  const weeks = Math.ceil(days.length / 7);
  const months = Array.from({ length: weeks }, (_, week) => ({
    week,
    name: monthName(days[week * 7].date),
  }))
    .filter(({ name, week }, i, all) => week === 0 || name !== all[i - 1].name)
    // A month with under three weeks showing has no room for its name.
    .filter(({ week }, i, all) => (all[i + 1]?.week ?? weeks) - week >= 3);

  return (
    <section className="col section" id="github">
      <div className="split">
        <h2>{plural(total)} in the last year</h2>
        <a className="note" href={`https://github.com/${site.github}`}>
          GitHub
        </a>
      </div>
      <div
        className="graph"
        role="img"
        aria-label={`${plural(total)} on GitHub, by day, from ${formatDate(days[0].date)} to ${formatDate(days[days.length - 1].date)}`}
        style={{ "--weeks": weeks } as CSSProperties}
      >
        <div className="graph-months">
          {months.map(({ name, week }) => (
            <span key={week} style={{ gridColumnStart: week + 1 }}>
              {name}
            </span>
          ))}
        </div>
        <div className="graph-weekdays">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>
        <div className="graph-days">
          {days.map(({ date, count, level }) => (
            <i key={date} data-level={level} title={`${plural(count)} on ${formatDate(date)}`} />
          ))}
        </div>
      </div>
      <p className="graph-key" aria-hidden="true">
        Less
        {LEVELS.map((level) => (
          <i key={level} data-level={level} />
        ))}
        More
      </p>
    </section>
  );
}
