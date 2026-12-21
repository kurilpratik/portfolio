import { site } from "@/content/site";

export type Day = { date: string; count: number; level: number };
export type Contributions = { total: number; days: Day[] };

const SIX_HOURS = 60 * 60 * 6;

/**
 * The last year of contributions, as shown on the public GitHub profile.
 * GitHub's API needs a token for this, so it is read from the profile's own HTML.
 * Returns null when GitHub is down or changes that HTML; the page then leaves the graph out.
 */
export async function getContributions(): Promise<Contributions | null> {
  try {
    // Hosts keep the fetch cache between deploys; GitHub ignores `build`, but it makes each deploy fetch afresh.
    const url = `https://github.com/users/${site.github}/contributions?build=${process.env.BUILD_TIME}`;
    const res = await fetch(url, {
      next: { revalidate: SIX_HOURS },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    return parse(await res.text());
  } catch (error) {
    console.error("Could not load GitHub contributions:", error);
    return null;
  }
}

function parse(html: string): Contributions {
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)/g)) {
    counts.set(id, parseInt(text.replaceAll(",", ""), 10) || 0); // "No contributions on …" is 0
  }

  const days: Day[] = [];
  for (const [cell] of html.matchAll(/<td[^>]*\sdata-date="[^>]*>/g)) {
    const attr = (name: string) => cell.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "";
    days.push({
      date: attr("data-date"),
      count: counts.get(attr("id")) ?? 0,
      level: Number(attr("data-level")),
    });
  }
  if (days.length === 0) throw new Error("no days found in GitHub's HTML");

  // GitHub lists every Sunday, then every Monday, and so on.
  days.sort((a, b) => a.date.localeCompare(b.date));
  return { total: days.reduce((sum, day) => sum + day.count, 0), days };
}
