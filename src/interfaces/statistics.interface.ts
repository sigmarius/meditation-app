export interface StatisticsChangeApiResponse {
  data: {
    stat: StatItem;
    message: string;
    status: string;
  };
}

export interface StatsApiResponse {
  data: StatsData;
  status: string;
}

export interface StatSummary {
  total_minutes: number;
  total_anxiety: number;
  total_calm: number;
  total_focus: number;
  total_relax: number;
}

interface StatItem {
  id: number;
  created_at: string;
  updated_at: string;
  user_id: number;
  date: string;
  duration_min: number;
  feeling_calm: number;
  feeling_relax: number;
  feeling_focus: number;
  feeling_anxiety: number;
}

// Определяем интерфейс для всего объекта данных
interface StatsData {
  stats: StatItem[];
  summary: StatSummary;
}
