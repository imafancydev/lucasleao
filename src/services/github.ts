import { SITE_CONFIG } from "@/config/site";
import { GitHubProfile, GitHubUserApiResponse } from "@/types/github";

const GITHUB_API_BASE_URL = "https://api.github.com";
const GITHUB_REVALIDATE_SECONDS = 60 * 60 * 24;
const GITHUB_USER_AGENT = "lucasleao-portfolio";

const FALLBACK_GITHUB_PROFILE: GitHubProfile = {
  name: SITE_CONFIG.name,
  htmlUrl: SITE_CONFIG.githubUrl,
  avatarUrl: SITE_CONFIG.fallbackAvatarUrl,
};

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
