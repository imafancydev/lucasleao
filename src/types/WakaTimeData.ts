export type WakaTimeData = {
  data: {
    daily_average: number;
    decimal: string;
    digital: string;
    is_up_to_date: boolean;
    percent_calculated: number;
    range: {
      end: string;
      end_date: string;
      end_text: string;
      start: string;
      start_date: string;
      start_text: string;
      timezone: string;
    };
    text: string;
    timeout: number;
    total_seconds: number;
  };
};

export type WakaTimeCategory = {
  name: string;
  total_seconds: number;
  percent: number;
  digital: string;
  decimal: string;
  text: string;
  hours: number;
  minutes: number;
};

export type WakaTimeStatsData = {
  data: {
    human_readable_total: string;
    categories: WakaTimeCategory[];
  };
};

export type TWakaTimeData = WakaTimeData;
export type TWakaTimeStatsData = WakaTimeStatsData;
