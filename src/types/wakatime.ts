export interface WakaTimeAllTimeResponse {
  data?: {
    text?: string;
  };
}

export interface WakaTimeCategory {
  name: string;
  text: string;
}

export interface WakaTimeStatsResponse {
  data?: {
    categories?: WakaTimeCategory[];
  };
}

export interface WakaTimeMetrics {
  codingHours: string;
  aiCodingHours: string;
}
