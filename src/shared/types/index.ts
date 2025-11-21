// variation types
export interface Variation {
  id?: number;
  name: string;
}

// raw data types from JSON
export interface RawDailyData {
  date: string;
  visits: Record<string, number | undefined>;
  conversions: Record<string, number | undefined>;
}

export interface RawData {
  variations: Variation[];
  data: RawDailyData[];
}

// chart data point for Recharts
export interface ChartDataPoint {
  date: string;
  [key: string]: number | string;
}

// tooltip payload from Recharts
export interface TooltipPayloadItem {
  dataKey: string;
  name: string;
  value: number;
  color: string;
  payload: ChartDataPoint;
}

export interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

// chart props
export type LineStyleType = 'monotone' | 'linear' | 'step';
export type TimeGranularity = 'day' | 'week';

export interface ZoomDomain {
  x: [string, string] | null;
}
