import { SITE_CONFIG } from "@/config/site";
import {
  ContributionDay,
  ContributionLevel,
  GitHubContributionsData,
  GitHubProfile,
  GitHubUserApiResponse,
} from "@/types/github";

const GITHUB_API_BASE_URL = "https://api.github.com";
const GITHUB_REVALIDATE_SECONDS = 60 * 60 * 24;
const CONTRIBUTIONS_REVALIDATE_SECONDS = 60 * 60 * 6;
const GITHUB_USER_AGENT = "lucasleao-portfolio";
const FALLBACK_WEEKS_COUNT = 52;
const DAYS_PER_WEEK = 7;

const FALLBACK_GITHUB_PROFILE: GitHubProfile = {
  name: SITE_CONFIG.name,
  htmlUrl: SITE_CONFIG.githubUrl,
  avatarUrl: SITE_CONFIG.fallbackAvatarUrl,
};

function createEmptyContributions(): GitHubContributionsData {
  const weeks: ContributionDay[][] = [];
  const today = new Date();
  const totalDays = FALLBACK_WEEKS_COUNT * DAYS_PER_WEEK;

  for (let w = 0; w < FALLBACK_WEEKS_COUNT; w++) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < DAYS_PER_WEEK; d++) {
      const offset = totalDays - (w * DAYS_PER_WEEK + d) - 1;
      const date = new Date(today);
      date.setDate(today.getDate() - offset);
      week.push({
        date: date.toISOString().slice(0, 10),
        count: 0,
        level: 0,
      });
    }
    weeks.push(week);
  }

  return {
    totalContributions: 0,
    weeks,
    longestStreak: 0,
    currentStreak: 0,
    maxDailyCount: 0,
  };
}

function clampLevel(value: number): ContributionLevel {
  if (value <= 0) return 0;
  if (value === 1) return 1;
  if (value === 2) return 2;
  if (value === 3) return 3;
  return 4;
}

function parseTooltipCount(text: string): number {
  const match = text.match(/^([\d,]+)\s+contribution/i);
  if (!match) return 0;
  return Number.parseInt(match[1].replace(/,/g, ""), 10) || 0;
}

function computeStats(days: ContributionDay[]): {
  longestStreak: number;
  currentStreak: number;
  maxDailyCount: number;
} {
  let longestStreak = 0;
  let runningStreak = 0;
  let maxDailyCount = 0;

  for (const day of days) {
    if (day.count > maxDailyCount) {
      maxDailyCount = day.count;
    }
    if (day.count > 0) {
      runningStreak += 1;
      if (runningStreak > longestStreak) {
        longestStreak = runningStreak;
      }
    } else {
      runningStreak = 0;
    }
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      currentStreak += 1;
    } else if (i < days.length - 1) {
      break;
    }
  }

  return { longestStreak, currentStreak, maxDailyCount };
}

function parseContributionsHtml(html: string): GitHubContributionsData | null {
  const tooltipCounts = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for="(contribution-day-component-\d+-\d+)"[^>]*>([^<]+)<\/tool-tip>/g;

  for (const match of html.matchAll(tooltipRegex)) {
    tooltipCounts.set(match[1], parseTooltipCount(match[2].trim()));
  }

  const cellsByWeek = new Map<number, Map<number, ContributionDay>>();
  const cellRegex = /<td[^>]*class="ContributionCalendar-day"[^>]*>/g;

  for (const match of html.matchAll(cellRegex)) {
    const tag = match[0];
    const idMatch = tag.match(/id="(contribution-day-component-(\d+)-(\d+))"/);
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/data-level="(\d)"/);

    if (!idMatch || !dateMatch || !levelMatch) continue;

    const fullId = idMatch[1];
    const dayIndex = Number.parseInt(idMatch[2], 10);
    const weekIndex = Number.parseInt(idMatch[3], 10);
    const level = clampLevel(Number.parseInt(levelMatch[1], 10));
    const count = tooltipCounts.get(fullId) ?? (level > 0 ? level : 0);

    let weekMap = cellsByWeek.get(weekIndex);
    if (!weekMap) {
      weekMap = new Map<number, ContributionDay>();
      cellsByWeek.set(weekIndex, weekMap);
    }

    weekMap.set(dayIndex, {
      date: dateMatch[1],
      count,
      level,
    });
  }

  if (cellsByWeek.size === 0) return null;

  const sortedWeekIndices = [...cellsByWeek.keys()].sort((a, b) => a - b);
  const weeks: ContributionDay[][] = sortedWeekIndices.map((weekIdx) => {
    const weekMap = cellsByWeek.get(weekIdx)!;
    return [...weekMap.keys()]
      .sort((a, b) => a - b)
      .map((dayIdx) => weekMap.get(dayIdx)!);
  });

  const chronologicalDays = weeks.flat();
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const parsedTotal = totalMatch
    ? Number.parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : chronologicalDays.reduce((sum, day) => sum + day.count, 0);

  const { longestStreak, currentStreak, maxDailyCount } =
    computeStats(chronologicalDays);

  return {
    totalContributions: parsedTotal,
    weeks,
    longestStreak,
    currentStreak,
    maxDailyCount,
  };
}

export async function fetchGitHubProfile(): Promise<GitHubProfile> {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE_URL}/users/${SITE_CONFIG.githubUsername}`,
      {
        method: "GET",
        headers: {
          "User-Agent": GITHUB_USER_AGENT,
        },
        next: {
          revalidate: GITHUB_REVALIDATE_SECONDS,
        },
      },
    );

    if (!response.ok) {
      return FALLBACK_GITHUB_PROFILE;
    }

    const data: GitHubUserApiResponse = await response.json();

    return {
      name: data.name || FALLBACK_GITHUB_PROFILE.name,
      htmlUrl: data.html_url || FALLBACK_GITHUB_PROFILE.htmlUrl,
      avatarUrl: data.avatar_url || FALLBACK_GITHUB_PROFILE.avatarUrl,
    };
  } catch {
    return FALLBACK_GITHUB_PROFILE;
  }
}

export async function fetchGitHubContributions(): Promise<GitHubContributionsData> {
  try {
    const response = await fetch(
      `https://github.com/users/${SITE_CONFIG.githubUsername}/contributions`,
      {
        method: "GET",
        headers: {
          "User-Agent": GITHUB_USER_AGENT,
        },
        next: {
          revalidate: CONTRIBUTIONS_REVALIDATE_SECONDS,
        },
      },
    );

    if (!response.ok) {
      return createEmptyContributions();
    }

    const html = await response.text();
    return parseContributionsHtml(html) ?? createEmptyContributions();
  } catch {
    return createEmptyContributions();
  }
}
