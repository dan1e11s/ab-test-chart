import type { CustomTooltipProps, TooltipPayloadItem } from '../../../../shared/types';
import { formatDateForDisplay } from '../../../../shared/lib';
import styles from './ChartTooltip.module.css';

export const ChartTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload?.length || !label) return null;

  const sortedPayload = [...payload].sort((a, b) => b.value - a.value);
  const maxValue = sortedPayload[0]?.value;
  const formattedDate = formatDateForDisplay(label);

  return (
    <div className={styles.tooltip}>
      <div className={styles.header}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect x="1" y="2" width="12" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <path d="M1 5H13" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 1V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M10 1V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>{formattedDate}</span>
      </div>
      <div className={styles.content}>
        {sortedPayload.map((entry: TooltipPayloadItem) => (
          <div key={entry.dataKey} className={styles.row}>
            <div className={styles.left}>
              <span className={styles.dot} style={{ backgroundColor: entry.color }} />
              <span className={styles.name}>{entry.name}</span>
              {entry.value === maxValue && <TrophyIcon />}
            </div>
            <span className={styles.value}>
              {entry.value.toFixed(2).replace('.', ',')}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const TrophyIcon = () => (
  <svg className={styles.trophy} width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M4 2H10V5C10 6.65685 8.65685 8 7 8C5.34315 8 4 6.65685 4 5V2Z" stroke="#F2994A" strokeWidth="1.2" />
    <path d="M4 3H2.5C2.5 4.5 3 5 4 5" stroke="#F2994A" strokeWidth="1.2" />
    <path d="M10 3H11.5C11.5 4.5 11 5 10 5" stroke="#F2994A" strokeWidth="1.2" />
    <path d="M7 8V10" stroke="#F2994A" strokeWidth="1.2" />
    <path d="M5 10H9V11H5V10Z" fill="#F2994A" />
    <path d="M4 11H10V12H4V11Z" fill="#F2994A" />
  </svg>
);
