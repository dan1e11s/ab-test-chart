import { useState, forwardRef } from 'react';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
  ReferenceLine,
} from 'recharts';
import type {
  ChartDataPoint,
  Variation,
  LineStyleType,
  ZoomDomain,
} from '../../../../shared/types';
import { getVariationColor, formatDateForAxis } from '../../../../shared/lib';
import { getVariationId } from '../../../../entities/variation';
import { ChartTooltip } from '../ChartTooltip';
import styles from './LineChart.module.css';


interface LineChartProps {
  data: ChartDataPoint[];
  variations: Variation[];
  selectedVariations: string[];
  lineStyle: LineStyleType;
  zoomDomain: ZoomDomain;
  onZoom: (domain: ZoomDomain) => void;
}

export const LineChart = forwardRef<HTMLDivElement, LineChartProps>(
  ({ data, variations, selectedVariations, lineStyle, zoomDomain, onZoom }, ref) => {
    const [refAreaLeft, setRefAreaLeft] = useState<string | null>(null);
    const [refAreaRight, setRefAreaRight] = useState<string | null>(null);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleMouseDown = (state: any) => {
      if (state?.activeLabel) setRefAreaLeft(state.activeLabel as string);
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleMouseMove = (state: any) => {
      if (state) {
        if (refAreaLeft && state.activeLabel) {
          setRefAreaRight(state.activeLabel as string);
        }
        if (typeof state.activeTooltipIndex === 'number') {
          setActiveIndex(state.activeTooltipIndex);
        }
      }
    };

    const handleMouseUp = () => {
      if (refAreaLeft && refAreaRight) {
        const [left, right] = [refAreaLeft, refAreaRight].sort();
        onZoom({ x: [left, right] });
      }
      setRefAreaLeft(null);
      setRefAreaRight(null);
    };

    const handleMouseLeave = () => {
      setActiveIndex(null);
    };

    const filteredData = zoomDomain.x
      ? data.filter((d) => d.date >= zoomDomain.x![0] && d.date <= zoomDomain.x![1])
      : data;

    return (
      <div className={styles.wrapper} ref={ref}>
        <ResponsiveContainer width="100%" height={400}>
          <RechartsLineChart
            data={filteredData}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
          >
            <CartesianGrid
              strokeDasharray="4 4"
              vertical
              stroke="var(--border-color)"
              strokeOpacity={0.5}
            />
            <XAxis
              dataKey="date"
              stroke="var(--text-secondary)"
              tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              dy={10}
              tickFormatter={formatDateForAxis}
            />
            <YAxis
              stroke="var(--text-secondary)"
              tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              dx={-5}
              tickFormatter={(value: number) => `${value}%`}
              domain={[0, 'auto']}
            />
            <Tooltip content={<ChartTooltip />} cursor={false} />

            {activeIndex !== null && filteredData[activeIndex] && (
              <ReferenceLine
                x={filteredData[activeIndex].date}
                stroke="var(--text-secondary)"
                strokeDasharray="4 4"
                strokeOpacity={0.5}
              />
            )}

            {variations.map((v) => {
              const id = getVariationId(v);
              if (!selectedVariations.includes(id)) return null;

              return (
                <Line
                  key={id}
                  type={lineStyle}
                  dataKey={id}
                  name={v.name}
                  stroke={getVariationColor(id)}
                  activeDot={{
                    r: 5,
                    strokeWidth: 2,
                    stroke: 'var(--card-bg)',
                    fill: getVariationColor(id),
                  }}
                  strokeWidth={2}
                  dot={false}
                  animationDuration={300}
                  connectNulls
                />
              );
            })}

            {refAreaLeft && refAreaRight && (
              <ReferenceArea
                x1={refAreaLeft}
                x2={refAreaRight}
                strokeOpacity={0.3}
                fill="var(--text-secondary)"
                fillOpacity={0.1}
              />
            )}
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

LineChart.displayName = 'LineChart';
