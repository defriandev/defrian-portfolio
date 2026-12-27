import { cacheLife } from "next/cache";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  weekIndex: number;
  dayOfWeek: number;
}

export interface GitHubYearActivity {
  year: number;
  total: number;
  longestStreak: {
    days: number;
    startDate: string;
    endDate: string;
  };
  peakDay: {
    date: string;
    count: number;
  } | null;
  days: GitHubContributionDay[];
  source: "graphql" | "public";
}

function computeStats(days: GitHubContributionDay[]) {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));

  let bestLen = 0;
  let bestStart = "";
  let bestEnd = "";
  let curLen = 0;
  let curStart = "";

  let peak: { date: string; count: number } | null = null;

  for (const day of sorted) {
    if (day.count > 0) {
      if (curLen === 0) curStart = day.date;
      curLen += 1;
      if (curLen > bestLen) {
        bestLen = curLen;
        bestStart = curStart;
        bestEnd = day.date;
      }
      if (!peak || day.count > peak.count) {
        peak = { date: day.date, count: day.count };
      }
    } else {
      curLen = 0;
      curStart = "";
    }
  }

  return {
    longestStreak: {
      days: bestLen,
      startDate: bestStart,
      endDate: bestEnd,
    },
    peakDay: peak,
  };
}

async function fetchFromGraphQL(
  username: string,
  year: number,
  token: string
): Promise<GitHubYearActivity | null> {
  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;

  const query = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
                weekday
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "defrian-portfolio",
    },
    body: JSON.stringify({ query, variables: { login: username, from, to } }),
  });

  if (!res.ok) return null;
  const json = await res.json();
  const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar?.weeks) return null;

  const levelMap: Record<string, 0 | 1 | 2 | 3 | 4> = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };

  const days: GitHubContributionDay[] = [];
  calendar.weeks.forEach(
    (
      week: {
        contributionDays: {
          date: string;
          contributionCount: number;
          contributionLevel: string;
          weekday: number;
        }[];
      },
      weekIndex: number
    ) => {
      for (const d of week.contributionDays) {
        days.push({
          date: d.date,
          count: d.contributionCount,
          level: levelMap[d.contributionLevel] ?? 0,
          weekIndex,
          dayOfWeek: d.weekday,
        });
      }
    }
  );

  const stats = computeStats(days);
  return {
    year,
    total: Number(calendar.totalContributions ?? 0),
    ...stats,
    days,
    source: "graphql",
  };
}

async function fetchFromPublicCalendar(
  username: string,
  year: number
): Promise<GitHubYearActivity | null> {
  const url = `https://github.com/users/${encodeURIComponent(
    username
  )}/contributions?from=${year}-01-01&to=${year}-12-31`;

  const res = await fetch(url, {
    headers: {
      Accept: "text/html",
      "User-Agent": "defrian-portfolio",
    },
  });

  if (!res.ok) return null;
  const html = await res.text();

  // Extract tooltip counts keyed by component id
  const countById = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for="(contribution-day-component-[^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const id = tipMatch[1];
    const text = tipMatch[2].trim();
    if (text.startsWith("No contributions")) {
      countById.set(id, 0);
    } else {
      const numMatch = /^(\d[\d,]*)\s+contribution/.exec(text);
      countById.set(id, numMatch ? Number(numMatch[1].replace(/,/g, "")) : 0);
    }
  }

  // Extract each day cell
  const days: GitHubContributionDay[] = [];
  const cellRegex = /<td\b([^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*)>/g;
  let cellMatch: RegExpExecArray | null;

  while ((cellMatch = cellRegex.exec(html)) !== null) {
    const attrs = cellMatch[1];
    const date = cellMatch[2];
    const idMatch = /\bid="(contribution-day-component-(\d+)-(\d+))"/.exec(attrs);
    const levelMatch = /\bdata-level="([0-4])"/.exec(attrs);

    if (!idMatch) continue;
    const id = idMatch[1];
    const dayOfWeek = Number(idMatch[2]);
    const weekIndex = Number(idMatch[3]);
    const level = (levelMatch ? Number(levelMatch[1]) : 0) as 0 | 1 | 2 | 3 | 4;
    const count = countById.get(id) ?? (level > 0 ? level : 0);

    days.push({
      date,
      count,
      level,
      weekIndex,
      dayOfWeek,
    });
  }

  if (days.length === 0) return null;

  const headingMatch =
    /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions/i.exec(
      html
    );
  const parsedTotal = headingMatch
    ? Number(headingMatch[1].replace(/,/g, ""))
    : days.reduce((sum, d) => sum + d.count, 0);

  const stats = computeStats(days);
  return {
    year,
    total: parsedTotal,
    ...stats,
    days,
    source: "public",
  };
}

export async function getGitHubActivity(
  username: string = "defriandev",
  years: number[] = [2026, 2025, 2024]
): Promise<GitHubYearActivity[]> {
  "use cache";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;

  const results = await Promise.all(
    years.map(async (year) => {
      try {
        if (token) {
          const gql = await fetchFromGraphQL(username, year, token);
          if (gql) return gql;
        }
        return await fetchFromPublicCalendar(username, year);
      } catch {
        return null;
      }
    })
  );

  return results.filter((item): item is GitHubYearActivity => item !== null);
}
