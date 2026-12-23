import { TWakaTimeData, TWakaTimeStatsData } from "@/types/WakaTimeData";
import { env } from "process";

const FALLBACK_WAKATIME_DATA = {
  data: {
    text: "0 hrs",
  },
} as TWakaTimeData;

const FALLBACK_AI_CODING_TEXT = "0 hrs";

export const fetchWakaTimeData = async (): Promise<TWakaTimeData> => {
  const token = env.WAKATIME_OAUTH_TOKEN || env.WAKATIME_API_SECRET_KEY;
  if (!token) {
    return FALLBACK_WAKATIME_DATA;
  }

  try {
    const response = await fetch(
      "https://wakatime.com/api/v1/users/current/all_time_since_today",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        next: {
          revalidate: 151200,
        },
      },
    );

    if (!response.ok) {
      return FALLBACK_WAKATIME_DATA;
    }

    const data = await response.json();
    if (!data?.data?.text) {
      return FALLBACK_WAKATIME_DATA;
    }
    return data;
  } catch (err) {
    return FALLBACK_WAKATIME_DATA;
  }
};

export const fetchWakaTimeAICodingHours = async (): Promise<string> => {
  const token = env.WAKATIME_OAUTH_TOKEN || env.WAKATIME_API_SECRET_KEY;
  if (!token) {
    return FALLBACK_AI_CODING_TEXT;
  }

  try {
    const response = await fetch(
      "https://wakatime.com/api/v1/users/current/stats/all_time",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        next: {
          revalidate: 151200,
        },
      },
    );

    if (!response.ok) {
      return FALLBACK_AI_CODING_TEXT;
    }

    const data: TWakaTimeStatsData = await response.json();
    const aiCodingCategory = data?.data?.categories?.find(
      (category) => category.name.toLowerCase() === "ai coding",
    );

    return aiCodingCategory?.text || FALLBACK_AI_CODING_TEXT;
  } catch (err) {
    return FALLBACK_AI_CODING_TEXT;
  }
};
