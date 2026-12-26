import { BarChart3, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useStudents } from '../../context/StudentContext';
import type { Student } from '../../types/student';
import { getEnrollmentTrend } from '../../utils/studentHelpers';
import { EmptyState } from '../common/EmptyState';

interface EnrollmentChartProps {
  students: Student[];
}

export function EnrollmentChart({ students }: EnrollmentChartProps) {
  const { settings } = useStudents();
  const [period, setPeriod] = useState<6 | 12 | 'all'>(12);

  const isDark = settings.theme === 'dark';
  const totalColor = isDark ? '#60A5FA' : '#5546F5';
  const activeColor = isDark ? '#2DD4BF' : '#16A36A';
  const data = getEnrollmentTrend(students, period);

  return (
    <section className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col h-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#EEF0FF] dark:bg-[#60A5FA]/15 text-[#5546F5] dark:text-[#60A5FA] flex items-center justify-center">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
              Student Overview
            </h2>
            <p className="text-xs text-[#646D8F] dark:text-[#94A3B8]">
              Cumulative total vs active enrollments
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3 text-xs font-medium text-[#646D8F] dark:text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 rounded-full bg-[#5546F5] dark:bg-[#60A5FA]" />
              Total
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 rounded-full bg-[#16A36A] dark:bg-[#2DD4BF]" />
              Active
            </span>
          </div>

          <div className="relative">
            <label htmlFor="overview-period-select" className="sr-only">
              Select enrollment chart time period
            </label>
            <select
              id="overview-period-select"
              value={String(period)}
              onChange={(e) => {
                const val = e.target.value;
                setPeriod(val === 'all' ? 'all' : (Number(val) as 6 | 12));
              }}
              className="h-9 appearance-none pl-3.5 pr-8 rounded-xl border border-[#DCE0EE] dark:border-[#303947] bg-[#F7F8FF] dark:bg-[#222A36] text-xs font-semibold text-[#151B3A] dark:text-[#F1F5F9] cursor-pointer focus:outline-none focus:border-[#5546F5] dark:focus:border-[#60A5FA]"
            >
              <option value="6" className="dark:bg-[#222A36] dark:text-[#F1F5F9]">Last 6 Months</option>
              <option value="12" className="dark:bg-[#222A36] dark:text-[#F1F5F9]">Last 12 Months</option>
              <option value="all" className="dark:bg-[#222A36] dark:text-[#F1F5F9]">All Time</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#737B9B] dark:text-[#94A3B8]" />
          </div>
        </div>
      </div>

      {data.length === 0 ? (
        <EmptyState
          icon={<BarChart3 className="w-6 h-6" />}
          title="No enrollment history yet"
          description="Register students to start visualizing monthly enrollment growth."
        />
      ) : (
        <div className="flex-1 min-h-[240px] w-full">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="totalStudentsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={totalColor} stopOpacity={isDark ? 0.34 : 0.28} />
                  <stop offset="95%" stopColor={totalColor} stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="activeStudentsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={activeColor} stopOpacity={isDark ? 0.24 : 0.18} />
                  <stop offset="95%" stopColor={activeColor} stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
                stroke={isDark ? '#303947' : '#E9ECF6'}
              />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: isDark ? '#94A3B8' : '#646D8F', fontSize: 12 }}
                dy={8}
              />
              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fill: isDark ? '#94A3B8' : '#646D8F', fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#222A36' : '#151B3A',
                  border: isDark ? '1px solid #303947' : '1px solid rgba(120,102,255,0.28)',
                  borderRadius: '12px',
                  color: isDark ? '#F1F5F9' : '#FFFFFF',
                  fontSize: '12px',
                  padding: '8px 12px',
                }}
                labelStyle={{
                  color: isDark ? '#94A3B8' : '#C7D2FE',
                  fontWeight: 600,
                  marginBottom: '4px',
                }}
                itemStyle={{ color: isDark ? '#F1F5F9' : '#FFFFFF', padding: '1px 0' }}
              />
              <Area
                type="monotone"
                dataKey="totalStudents"
                name="Total Students"
                stroke={totalColor}
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#totalStudentsFill)"
                isAnimationActive={false}
                activeDot={{
                  r: 5,
                  fill: totalColor,
                  stroke: isDark ? '#191F29' : '#FFFFFF',
                  strokeWidth: 2,
                }}
              />
              <Area
                type="monotone"
                dataKey="activeStudents"
                name="Active Students"
                stroke={activeColor}
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#activeStudentsFill)"
                isAnimationActive={false}
                activeDot={{
                  r: 4,
                  fill: activeColor,
                  stroke: isDark ? '#191F29' : '#FFFFFF',
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
