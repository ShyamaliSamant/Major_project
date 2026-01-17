export interface Dashboard {
  id: string;
  name: string;
  description: string;
  embedUrl: string;
  category: string;
  source: string;
  refreshInterval: number; // in minutes
  thumbnail?: string;
  isLive?: boolean;
  lastUpdated: string;
  views: number;
}

export interface DashboardCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export type FilterOption = {
  value: string;
  label: string;
};
