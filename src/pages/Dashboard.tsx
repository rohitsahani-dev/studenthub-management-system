import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Search,
  UserPlus,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { EnrollmentChart } from '../components/dashboard/EnrollmentChart';
import { RecentStudents } from '../components/dashboard/RecentStudents';
import { StatCard } from '../components/dashboard/StatCard';
import { StudentFilters } from '../components/students/StudentFilters';
import { StudentTable } from '../components/students/StudentTable';
import { useStudents } from '../context/StudentContext';
import type { Student, StudentFilterState } from '../types/student';
import {
  calculateDashboardStats,
  filterStudents,
  getEnrollmentTrend,
  sortStudents,
} from '../utils/studentHelpers';

export function Dashboard() {
  const { students, settings, deleteStudent } = useStudents();
  const navigate = useNavigate();

  const [filters, setFilters] = useState<StudentFilterState>({
    search: '',
    course: 'ALL',
    status: 'ALL',
    enrollmentDate: '',
  });
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);

  const stats = useMemo(() => calculateDashboardStats(students), [students]);
  const trend = useMemo(() => getEnrollmentTrend(students, 6), [students]);

  const availableCourses = useMemo(
    () => Array.from(new Set(students.map((s) => s.course))).sort(),
    [students]
  );

  const previewStudents = useMemo(() => {
    const filtered = filterStudents(students, filters);
    return sortStudents(filtered, 'createdAt', 'desc').slice(0, 5);
  }, [students, filters]);

  const totalSpark = trend.map((p) => p.totalStudents);
  const activeSpark = trend.map((p) => p.activeStudents);
  const graduatedSpark = trend.map((p) => Math.max(0, p.totalStudents - p.activeStudents));
  const courseSpark = [
    Math.max(1, stats.totalCourses - 3),
    Math.max(1, stats.totalCourses - 2),
    Math.max(1, stats.totalCourses - 2),
    Math.max(1, stats.totalCourses - 1),
    stats.totalCourses,
    stats.totalCourses,
  ];

  const firstName = settings.adminName.split(/\s+/)[0] || 'Administrator';

  return (
    <div className="space-y-6 page-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#151B3A] dark:text-[#E8ECFF]">
            Welcome back, {firstName}!
          </h1>
          <p className="mt-1 text-sm text-[#646D8F] dark:text-slate-400">
            Here&rsquo;s what&rsquo;s happening with your students today.
          </p>
        </div>

        <Button
          size="lg"
          leftIcon={<UserPlus className="w-4 h-4" />}
          onClick={() => navigate('/register')}
        >
          Register New Student
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Students"
          value={stats.totalStudents}
          sublabel={`${students.length === 0 ? '0' : trend[trend.length - 1]?.newEnrollments ?? 0} this mo`}
          icon={<Users className="w-5 h-5" />}
          accent="blue"
          sparkline={totalSpark}
        />
        <StatCard
          label="Active Students"
          value={stats.activeStudents}
          sublabel={`${stats.activeRate}% active`}
          icon={<CheckCircle2 className="w-5 h-5" />}
          accent="green"
          sparkline={activeSpark}
        />
        <StatCard
          label="Graduated Students"
          value={stats.graduatedStudents}
          sublabel={`${stats.graduationRate}% rate`}
          icon={<GraduationCap className="w-5 h-5" />}
          accent="violet"
          sparkline={graduatedSpark}
        />
        <StatCard
          label="Total Courses"
          value={stats.totalCourses}
          sublabel="Active programs"
          icon={<BookOpen className="w-5 h-5" />}
          accent="amber"
          sparkline={courseSpark}
        />
      </div>

      {/* Overview Chart + Recently Registered */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-8 min-w-0">
          <EnrollmentChart students={students} />
        </div>
        <div className="xl:col-span-4 min-w-0">
          <RecentStudents students={students} />
        </div>
      </div>

      {/* Student Management Preview */}
      <section className="surface-card rounded-2xl overflow-hidden">
        <div className="p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#EEF0FF] dark:bg-[#5546F5]/15 text-[#5546F5] dark:text-[#8E82FF] flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                Students Management
              </h2>
            </div>

            <Link
              to="/students"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5546F5] dark:text-[#988BFF] hover:underline whitespace-nowrap"
            >
              <span>View All Students</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <StudentFilters
            filters={filters}
            availableCourses={availableCourses}
            viewMode="table"
            onViewModeChange={() => undefined}
            onChange={(next) => setFilters((prev) => ({ ...prev, ...next }))}
            onReset={() =>
              setFilters({ search: '', course: 'ALL', status: 'ALL', enrollmentDate: '' })
            }
            showViewToggle={false}
            showDateFilter={false}
            compact
          />
        </div>

        {students.length === 0 ? (
          <EmptyState
            icon={<Users className="w-6 h-6" />}
            title="No students registered yet"
            description="Add your first student record to start managing enrollments and analytics."
            actionLabel="Register Student"
            onAction={() => navigate('/register')}
          />
        ) : previewStudents.length === 0 ? (
          <EmptyState
            icon={<Search className="w-6 h-6" />}
            title="No matching students"
            description="Try adjusting your search or filter selections."
            actionLabel="Clear Filters"
            onAction={() =>
              setFilters({ search: '', course: 'ALL', status: 'ALL', enrollmentDate: '' })
            }
          />
        ) : (
          <StudentTable
            students={previewStudents}
            onDelete={(student) => setDeleteTarget(student)}
            showCheckboxes={false}
            compactIdColumn
          />
        )}

        <div className="px-5 sm:px-6 py-3.5 border-t border-[#EFF1F8] dark:border-[#20294C] flex flex-wrap items-center justify-between gap-2 text-xs text-[#646D8F] dark:text-slate-400">
          <span className="tabular-nums">
            Showing {previewStudents.length} of {students.length} student
            {students.length === 1 ? '' : 's'}
          </span>
          <Link
            to="/students"
            className="font-semibold text-[#5546F5] dark:text-[#988BFF] hover:underline"
          >
            Open full directory &rarr;
          </Link>
        </div>
      </section>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete student record?"
        message={
          deleteTarget
            ? `Are you sure you want to permanently remove ${deleteTarget.fullName} (${deleteTarget.id})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Student"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteStudent(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
