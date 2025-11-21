import rawData from '../../data.json';
import type { ChartDataPoint, RawData, RawDailyData } from '../../shared/types';

const data = rawData as RawData;

export const getChartData = (): ChartDataPoint[] => {
  return data.data.map((day: RawDailyData) => {
    const point: ChartDataPoint = { date: day.date };

    data.variations.forEach((v) => {
      const id = v.id !== undefined ? v.id.toString() : '0';
      const visits = day.visits[id] ?? 0;
      const conversions = day.conversions[id] ?? 0;

      point[id] = visits > 0 ? (conversions / visits) * 100 : 0;
    });

    return point;
  });
};
