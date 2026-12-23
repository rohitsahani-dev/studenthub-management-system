import type { ReactNode } from 'react';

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
  { iconBg: string; stroke: string; fill: string; text: string }
> = {
  blue: {
    iconBg: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300',
    stroke: '#3B82F6',
    fill: 'rgba(59, 130, 246, 0.14)',
    text: 'text-sky-700 dark:text-sky-300',
  },
  green: {
    iconBg: 'bg-emerald-50 text-[#16A36A] dark:bg-emerald-500/15 dark:text-emerald-300',
    stroke: '#16A36A',
    fill: 'rgba(22, 163, 106, 0.14)',
    text: 'text-[#16A36A] dark:text-emerald-300',
  },
  violet: {
    iconBg: 'bg-violet-50 text-[#5546F5] dark:bg-violet-500/15 dark:text-violet-300',
    stroke: '#6B5BFF',
    fill: 'rgba(107, 91, 255, 0.16)',
    text: 'text-[#5546F5] dark:text-violet-300',
  },
  amber: {
    iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
    stroke: '#F59E0B',
    fill: 'rgba(245, 158, 11, 0.16)',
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
          <p className="text-[26px] leading-none font-bold text-[#151B3A] dark:text-[#E8ECFF] tabular-nums">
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
        <p className="text-[13px] font-semibold text-[#4E577A] dark:text-slate-300 leading-snug whitespace-nowrap">
          {label}
        </p>
        {sparkline ? (
          <MiniSparkline points={sparkline} stroke={styles.stroke} fill={styles.fill} />
        ) : null}
      </div>
    </div>
  );
}
