import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  PieChart as PieChartIcon,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { EmptyState } from '../components/common/EmptyState';
import { StatCard } from '../components/dashboard/StatCard';
import { useStudents } from '../context/StudentContext';
import {
  calculateDashboardStats,
  getCourseDistribution,
  getEnrollmentTrend,
  getStatusDistribution,
} from '../utils/studentHelpers';

export function Analytics() {
  const { students, settings } = useStudents();
  const navigate = useNavigate();
  const [period, setPeriod] = useState<6 | 12 | 'all'>(12);

  const isDark = settings.theme === 'dark';

  const stats = useMemo(() => calculateDashboardStats(students), [students]);
  const trend = useMemo(() => getEnrollmentTrend(students, period), [students, period]);
  const courses = useMemo(() => getCourseDistribution(students), [students]);
  const statuses = useMemo(() => getStatusDistribution(students), [students]);

  const tooltipStyle = {
    backgroundColor: isDark ? '#0B1028' : '#151B3A',
    border: '1px solid rgba(120,102,255,0.28)',
    borderRadius: '12px',
    color: '#FFFFFF',
    fontSize: '12px',
    padding: '8px 12px',
  };

  return (
    <div className="space-y-6 page-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#151B3A] dark:text-[#E8ECFF]">
            Analytics
          </h1>
          <p className="mt-1 text-sm text-[#646D8F] dark:text-slate-400">
            Enrollment trends, course distribution, and student status insights derived from live records.
          </p>
        </div>

        <div className="relative self-start sm:self-auto">
          <select
            aria-label="Analytics time period"
            value={String(period)}
            onChange={(e) => {
              const val = e.target.value;
              setPeriod(val === 'all' ? 'all' : (Number(val) as 6 | 12));
            }}
            className="h-10 appearance-none pl-3.5 pr-9 rounded-xl border border-[#DCE0EE] dark:border-[#273156] bg-white dark:bg-[#131936] text-xs font-semibold text-[#151B3A] dark:text-slate-200 cursor-pointer focus:outline-none focus:border-[#5546F5]"
          >
            <option value="6">Last 6 Months</option>
            <option value="12">Last 12 Months</option>
            <option value="all">All Time</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#737B9B] dark:text-slate-400" />
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Enrollment"
          value={stats.totalStudents}
          sublabel="All records"
          icon={<Users className="w-5 h-5" />}
          accent="blue"
          sparkline={trend.slice(-6).map((t) => t.totalStudents)}
        />
        <StatCard
          label="Active Rate"
          value={`${stats.activeRate}%`}
          sublabel={`${stats.activeStudents} active`}
          icon={<CheckCircle2 className="w-5 h-5" />}
          accent="green"
          sparkline={trend.slice(-6).map((t) => t.activeStudents)}
        />
        <StatCard
          label="Graduation Rate"
          value={`${stats.graduationRate}%`}
          sublabel={`${stats.graduatedStudents} graduated`}
          icon={<GraduationCap className="w-5 h-5" />}
          accent="violet"
          sparkline={trend.slice(-6).map((t) => Math.max(0, t.totalStudents - t.activeStudents))}
        />
        <StatCard
          label="Active Courses"
          value={stats.totalCourses}
          sublabel="Enrolled programs"
          icon={<BookOpen className="w-5 h-5" />}
          accent="amber"
          sparkline={courses.slice(0, 6).map((c) => c.total)}
        />
      </div>

      {students.length === 0 ? (
        <div className="surface-card rounded-2xl p-8">
          <EmptyState
            icon={<BarChart3 className="w-6 h-6" />}
            title="No analytics data available"
            description="Register students to unlock enrollment trend charts, course distributions, and status breakdowns."
            actionLabel="Register Student"
            onAction={() => navigate('/register')}
          />
        </div>
      ) : (
        <>
          {/* Row 1: Monthly Enrollment Trend + Status Donut */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
            <section className="xl:col-span-8 surface-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#EEF0FF] dark:bg-[#5546F5]/15 text-[#5546F5] dark:text-[#8E82FF] flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                    Monthly Enrollment Trends
                  </h2>
                  <p className="text-xs text-[#646D8F] dark:text-slate-400">
                    Cumulative student growth and active roster over time
                  </p>
                </div>
              </div>

              <div className="h-[290px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trend} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="analyticsTotal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#5546F5" stopOpacity={0.32} />
                        <stop offset="95%" stopColor="#5546F5" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="analyticsActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#16A36A" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#16A36A" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke={isDark ? '#242E52' : '#E9ECF6'}
                    />
                    <XAxis
                      dataKey="label"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: isDark ? '#94A3B8' : '#646D8F', fontSize: 12 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: isDark ? '#94A3B8' : '#646D8F', fontSize: 12 }}
                    />
                    <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#FFFFFF' }} />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                    <Area
                      type="monotone"
                      dataKey="totalStudents"
                      name="Total Students"
                      stroke="#5546F5"
                      strokeWidth={2.5}
                      fill="url(#analyticsTotal)"
                      isAnimationActive={false}
                    />
                    <Area
                      type="monotone"
                      dataKey="activeStudents"
                      name="Active Students"
                      stroke="#16A36A"
                      strokeWidth={2}
                      fill="url(#analyticsActive)"
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="xl:col-span-4 surface-card rounded-2xl p-5 sm:p-6 flex flex-col">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#EEF0FF] dark:bg-[#5546F5]/15 text-[#5546F5] dark:text-[#8E82FF] flex items-center justify-center">
                  <PieChartIcon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                    Student Status
                  </h2>
                  <p className="text-xs text-[#646D8F] dark:text-slate-400">
                    Distribution by current status
                  </p>
                </div>
              </div>

              <div className="relative h-[210px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statuses}
                      dataKey="count"
                      nameKey="status"
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={84}
                      paddingAngle={3}
                      isAnimationActive={false}
                    >
                      {statuses.map((entry) => (
                        <Cell key={entry.status} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#FFFFFF' }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-[#151B3A] dark:text-[#E8ECFF] tabular-nums">
                    {stats.totalStudents}
                  </span>
                  <span className="text-[11px] font-medium text-[#646D8F] dark:text-slate-400">
                    Students
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {statuses.map((item) => {
                  const pct = stats.totalStudents
                    ? Math.round((item.count / stats.totalStudents) * 100)
                    : 0;
                  return (
                    <li
                      key={item.status}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-[#394263] dark:text-slate-200">
                        <span
                          className="w-2.5 h-2.5 rounded-sm shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.status}
                      </span>
                      <span className="font-semibold text-[#151B3A] dark:text-slate-200 tabular-nums">
                        {item.count} ({pct}%)
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>

          {/* Row 2: Course Distribution + Active vs Graduated by Course */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            <section className="surface-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#EEF0FF] dark:bg-[#5546F5]/15 text-[#5546F5] dark:text-[#8E82FF] flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                    Course Distribution
                  </h2>
                  <p className="text-xs text-[#646D8F] dark:text-slate-400">
                    Total students enrolled per academic program
                  </p>
                </div>
              </div>

              <div className="h-[270px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={courses} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke={isDark ? '#242E52' : '#E9ECF6'}
                    />
                    <XAxis
                      dataKey="course"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: isDark ? '#94A3B8' : '#646D8F', fontSize: 12 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: isDark ? '#94A3B8' : '#646D8F', fontSize: 12 }}
                    />
                    <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#FFFFFF' }} />
                    <Bar
                      dataKey="total"
                      name="Students"
                      fill="#5546F5"
                      radius={[8, 8, 0, 0]}
                      maxBarSize={44}
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="surface-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#EEF0FF] dark:bg-[#5546F5]/15 text-[#5546F5] dark:text-[#8E82FF] flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                    Active vs Graduated by Course
                  </h2>
                  <p className="text-xs text-[#646D8F] dark:text-slate-400">
                    Cohort progression across academic programs
                  </p>
                </div>
              </div>

              <div className="h-[270px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={courses} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke={isDark ? '#242E52' : '#E9ECF6'}
                    />
                    <XAxis
                      dataKey="course"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: isDark ? '#94A3B8' : '#646D8F', fontSize: 12 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: isDark ? '#94A3B8' : '#646D8F', fontSize: 12 }}
                    />
                    <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#FFFFFF' }} />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                    <Bar
                      dataKey="active"
                      name="Active"
                      stackId="cohort"
                      fill="#16A36A"
                      radius={[0, 0, 0, 0]}
                      maxBarSize={42}
                      isAnimationActive={false}
                    />
                    <Bar
                      dataKey="graduated"
                      name="Graduated"
                      stackId="cohort"
                      fill="#5546F5"
                      radius={[8, 8, 0, 0]}
                      maxBarSize={42}
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
