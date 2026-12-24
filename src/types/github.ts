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
