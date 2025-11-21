import { useState, useMemo, useRef } from 'react';
import { startOfWeek, format } from 'date-fns';
import html2canvas from 'html2canvas';

import type {
  ChartDataPoint,
  LineStyleType,
  TimeGranularity,
  ZoomDomain,
} from '../../../../shared/types';
import { Dropdown, IconButton } from '../../../../shared/ui';
import { getVariations, getVariationId } from '../../../../entities/variation';
import { getChartData } from '../../../../entities/chart-data';
import { ThemeToggle } from '../../../../features/theme-toggle';
import { LineChart } from '../LineChart';
import styles from './ChartWidget.module.css';

const LINE_STYLE_LABELS: Record<LineStyleType, string> = {
  monotone: 'smooth',
  linear: 'line',
  step: 'step',
};

export const ChartWidget = () => {
  const variations = useMemo(() => getVariations(), []);
  const rawData = useMemo(() => getChartData(), []);
  const chartRef = useRef<HTMLDivElement>(null);

  const [selectedVariations, setSelectedVariations] = useState<string[]>(
    variations.map(getVariationId)
  );
  const [timeGranularity, setTimeGranularity] =
    useState<TimeGranularity>('day');
  const [lineStyle, setLineStyle] = useState<LineStyleType>('monotone');
  const [zoomDomain, setZoomDomain] = useState<ZoomDomain>({ x: null });

  const handleToggleVariation = (id: string) => {
    if (selectedVariations.includes(id)) {
      if (selectedVariations.length > 1) {
        setSelectedVariations(selectedVariations.filter((v) => v !== id));
      }
    } else {
      setSelectedVariations([...selectedVariations, id]);
    }
  };

  const handleExport = async () => {
    if (chartRef.current) {
      const canvas = await html2canvas(chartRef.current);
      const link = document.createElement('a');
      link.download = 'chart.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const handleZoomIn = () => {
    if (!zoomDomain.x && rawData.length > 4) {
      const startIdx = Math.floor(rawData.length * 0.25);
      const endIdx = Math.floor(rawData.length * 0.75);
      setZoomDomain({ x: [rawData[startIdx].date, rawData[endIdx].date] });
    }
  };

  const handleZoomOut = () => setZoomDomain({ x: null });
  const handleResetZoom = () => setZoomDomain({ x: null });

  const processedData = useMemo((): ChartDataPoint[] => {
    if (timeGranularity === 'day') return rawData;

    const weeklyData: Record<
      string,
      { count: number; sums: Record<string, number> }
    > = {};

    rawData.forEach((day) => {
      const weekStart = format(
        startOfWeek(new Date(day.date), { weekStartsOn: 1 }),
        'yyyy-MM-dd'
      );

      if (!weeklyData[weekStart]) {
        weeklyData[weekStart] = { count: 0, sums: {} };
      }

      weeklyData[weekStart].count++;

      Object.keys(day).forEach((key) => {
        if (key !== 'date') {
          const val = day[key] as number;
          weeklyData[weekStart].sums[key] =
            (weeklyData[weekStart].sums[key] || 0) + val;
        }
      });
    });

    return Object.keys(weeklyData).map((date) => {
      const week = weeklyData[date];
      const point: ChartDataPoint = { date };

      Object.keys(week.sums).forEach((key) => {
        point[key] = week.sums[key] / week.count;
      });

      return point;
    });
  }, [rawData, timeGranularity]);

  const variationsLabel =
    selectedVariations.length === variations.length
      ? 'All variations selected'
      : `${selectedVariations.length} variations selected`;

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <Dropdown label={variationsLabel} closeOnSelect={false}>
          {variations.map((v) => {
            const id = getVariationId(v);
            const isChecked = selectedVariations.includes(id);
            const isDisabled = selectedVariations.length === 1 && isChecked;

            return (
              <label
                key={id}
                className={`${styles.dropdownItem} ${
                  isDisabled ? styles.disabled : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => !isDisabled && handleToggleVariation(id)}
                  disabled={isDisabled}
                />
                <span className={styles.checkmark} />
                {v.name}
              </label>
            );
          })}
        </Dropdown>

        <Dropdown label={timeGranularity === 'day' ? 'Day' : 'Week'}>
          <button
            className={`${styles.option} ${
              timeGranularity === 'day' ? styles.active : ''
            }`}
            onClick={() => setTimeGranularity('day')}
          >
            Day
          </button>
          <button
            className={`${styles.option} ${
              timeGranularity === 'week' ? styles.active : ''
            }`}
            onClick={() => setTimeGranularity('week')}
          >
            Week
          </button>
        </Dropdown>

        <div className={styles.spacer} />

        <Dropdown label={`Line style: ${LINE_STYLE_LABELS[lineStyle]}`}>
          <button
            className={`${styles.option} ${
              lineStyle === 'linear' ? styles.active : ''
            }`}
            onClick={() => setLineStyle('linear')}
          >
            Line
          </button>
          <button
            className={`${styles.option} ${
              lineStyle === 'monotone' ? styles.active : ''
            }`}
            onClick={() => setLineStyle('monotone')}
          >
            Smooth
          </button>
          <button
            className={`${styles.option} ${
              lineStyle === 'step' ? styles.active : ''
            }`}
            onClick={() => setLineStyle('step')}
          >
            Step
          </button>
        </Dropdown>

        <IconButton onClick={handleExport} title="Export to PNG">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 10V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V10M8 2V10M8 10L5 7M8 10L11 7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </IconButton>

        <IconButton onClick={handleZoomOut} title="Zoom out">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M4 8H12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </IconButton>

        <IconButton onClick={handleZoomIn} title="Zoom in">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 4V12M4 8H12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </IconButton>

        <IconButton onClick={handleResetZoom} title="Reset zoom">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M4 2L2 4L4 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 4H6C7.10457 4 8 4.89543 8 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </IconButton>

        <ThemeToggle />
      </div>

      <div className={styles.chartArea}>
        <LineChart
          ref={chartRef}
          data={processedData}
          variations={variations}
          selectedVariations={selectedVariations}
          lineStyle={lineStyle}
          zoomDomain={zoomDomain}
          onZoom={setZoomDomain}
        />
      </div>
    </div>
  );
};
