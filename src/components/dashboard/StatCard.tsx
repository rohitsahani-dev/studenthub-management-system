import type { ReactNode } from 'react';
import { useStudents } from '../../context/StudentContext';

type StatAccent = 'blue' | 'green' | 'violet' | 'amber';

interface StatCardProps {
  label: string;
  value: number | string;
  sublabel: string;
  icon: ReactNode;
  accent: StatAccent;
  sparkline?: number[];
}

const ACCENT_MAP: Record<
  StatAccent,
  {
    iconBg: string;
    stroke: string;
    darkStroke: string;
    fill: string;
    darkFill: string;
    text: string;
  }
> = {
  blue: {
    iconBg: 'bg-sky-50 text-sky-600 dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]',
    stroke: '#3B82F6',
    darkStroke: '#60A5FA',
    fill: 'rgba(59, 130, 246, 0.14)',
    darkFill: 'rgba(96, 165, 250, 0.16)',
    text: 'text-sky-700 dark:text-[#60A5FA]',
  },
  green: {
    iconBg: 'bg-emerald-50 text-[#16A36A] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]',
    stroke: '#16A36A',
    darkStroke: '#2DD4BF',
    fill: 'rgba(22, 163, 106, 0.14)',
    darkFill: 'rgba(45, 212, 191, 0.15)',
    text: 'text-[#16A36A] dark:text-[#2DD4BF]',
  },
  violet: {
    iconBg: 'bg-violet-50 text-[#5546F5] dark:bg-[#94A3B8]/15 dark:text-[#CBD5E1]',
    stroke: '#6B5BFF',
    darkStroke: '#94A3B8',
    fill: 'rgba(107, 91, 255, 0.16)',
    darkFill: 'rgba(148, 163, 184, 0.15)',
    text: 'text-[#5546F5] dark:text-[#CBD5E1]',
  },
  amber: {
    iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300',
    stroke: '#F59E0B',
    darkStroke: '#FBBF24',
    fill: 'rgba(245, 158, 11, 0.16)',
    darkFill: 'rgba(251, 191, 36, 0.14)',
    text: 'text-amber-700 dark:text-amber-300',
  },
};

function MiniSparkline({
  points,
  stroke,
  fill,
}: {
  points: number[];
  stroke: string;
  fill: string;
}) {
  const safePoints = points.length >= 2 ? points : [0, 0, 1, 1, 2, 2];
  const max = Math.max(...safePoints, 1);
  const min = Math.min(...safePoints, 0);
  const range = Math.max(max - min, 1);
  const width = 68;
  const height = 26;

  const coords = safePoints.map((value, idx) => {
    const x = (idx / (safePoints.length - 1)) * width;
    const y = height - 4 - ((value - min) / range) * (height - 10);
    return { x, y };
  });

  const linePath = coords
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path d={areaPath} fill={fill} />
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  accent,
  sparkline,
}: StatCardProps) {
  const { settings } = useStudents();
  const isDark = settings.theme === 'dark';
  const styles = ACCENT_MAP[accent];

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center ${styles.iconBg}`}
          >
            {icon}
          </div>
          <p className="text-[26px] leading-none font-bold text-[#151B3A] dark:text-[#F1F5F9] tabular-nums">
            {value}
          </p>
        </div>

        <span
          className={`text-[11px] font-semibold tabular-nums whitespace-nowrap pt-1 ${styles.text}`}
        >
          {sublabel}
        </span>
      </div>

      <div className="flex items-end justify-between gap-3">
        <p className="text-[13px] font-semibold text-[#4E577A] dark:text-[#94A3B8] leading-snug whitespace-nowrap">
          {label}
        </p>
        {sparkline ? (
          <MiniSparkline
            points={sparkline}
            stroke={isDark ? styles.darkStroke : styles.stroke}
            fill={isDark ? styles.darkFill : styles.fill}
          />
        ) : null}
      </div>
    </div>
  );
}
