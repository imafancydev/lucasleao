import { TGitHubData } from "@/types/GitHubData";

const FALLBACK_GITHUB_DATA = {
  html_url: "https://github.com/imafancydev",
  avatar_url: "",
  name: "Lucas Leão",
} as TGitHubData;

export const fetchGitHubData = async (): Promise<TGitHubData> => {
  try {
    const res = await fetch(`https://api.github.com/users/imafancydev`, {
      method: "GET",
      headers: {
        "User-Agent": "lucasleao-portfolio",
      },
      next: {
        revalidate: 60 * 60 * 24,
      },
    });
    if (!res.ok) {
      return FALLBACK_GITHUB_DATA;
    }
    const data = await res.json();
    return {
      ...FALLBACK_GITHUB_DATA,
      ...data,
    };
  } catch (err) {
    return FALLBACK_GITHUB_DATA;
  }
};
