import { env } from "process";
import {
  WakaTimeAllTimeResponse,
  WakaTimeMetrics,
  WakaTimeStatsResponse,
} from "@/types/wakatime";

const WAKATIME_API_BASE_URL = "https://wakatime.com/api/v1/users/current";
const WAKATIME_REVALIDATE_SECONDS = 151200;
const FALLBACK_HOURS_LABEL = "0 hrs";
const AI_CODING_CATEGORY_NAME = "ai coding";

function getWakaTimeToken(): string | undefined {
  return env.WAKATIME_OAUTH_TOKEN || env.WAKATIME_API_SECRET_KEY;
}

async function fetchWakaTimeEndpoint<T>(endpoint: string): Promise<T | null> {
  const token = getWakaTimeToken();
  if (!token) {
    return null;
  }

  try {
    const response = await fetch(`${WAKATIME_API_BASE_URL}/${endpoint}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: {
        revalidate: WAKATIME_REVALIDATE_SECONDS,
      },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchWakaTimeMetrics(): Promise<WakaTimeMetrics> {
  const [allTimeData, statsData] = await Promise.all([
    fetchWakaTimeEndpoint<WakaTimeAllTimeResponse>("all_time_since_today"),
    fetchWakaTimeEndpoint<WakaTimeStatsResponse>("stats/all_time"),
  ]);

  const aiCodingCategory = statsData?.data?.categories?.find(
    (category) => category.name.toLowerCase() === AI_CODING_CATEGORY_NAME,
  );

  return {
    codingHours: allTimeData?.data?.text || FALLBACK_HOURS_LABEL,
    aiCodingHours: aiCodingCategory?.text || FALLBACK_HOURS_LABEL,
  };
}
