export interface GitHubProfile {
  name: string;
  htmlUrl: string;
  avatarUrl: string;
}

export interface GitHubUserApiResponse {
  name?: string | null;
  html_url?: string;
  avatar_url?: string;
}

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface GitHubContributionsData {
  totalContributions: number;
  weeks: ContributionDay[][];
  longestStreak: number;
  currentStreak: number;
  maxDailyCount: number;
}
