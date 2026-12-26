import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { StatCard } from '../components/dashboard/StatCard';
import { StudentCard } from '../components/students/StudentCard';
import { StudentFilters } from '../components/students/StudentFilters';
import { StudentTable } from '../components/students/StudentTable';
import { useStudents } from '../context/StudentContext';
import type {
  SortDirection,
  SortField,
  Student,
  StudentFilterState,
} from '../types/student';
import {
  calculateDashboardStats,
  filterStudents,
  getEnrollmentTrend,
  sortStudents,
} from '../utils/studentHelpers';

export function Students() {
  const {
    students,
    settings,
    globalSearch,
    setGlobalSearch,
    deleteStudent,
    deleteStudentsBulk,
  } = useStudents();
  const navigate = useNavigate();

  const [filters, setFilters] = useState<StudentFilterState>({
    search: globalSearch,
    course: 'ALL',
    status: 'ALL',
    enrollmentDate: '',
  });
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  // Sync global header search into local search input
  useEffect(() => {
    setFilters((prev) =>
      prev.search === globalSearch ? prev : { ...prev, search: globalSearch }
    );
    setPage(1);
  }, [globalSearch]);

  const stats = useMemo(() => calculateDashboardStats(students), [students]);
  const trend = useMemo(() => getEnrollmentTrend(students, 6), [students]);

  const availableCourses = useMemo(
    () => Array.from(new Set(students.map((s) => s.course))).sort(),
    [students]
  );

  const availableMonths = useMemo(() => {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const keys = Array.from(
      new Set(students.map((s) => s.enrollmentDate.slice(0, 7)).filter((k) => /^\d{4}-\d{2}$/.test(k)))
    ).sort((a, b) => b.localeCompare(a));
    return keys.map((key) => {
      const [y, m] = key.split('-').map((n) => Number.parseInt(n, 10));
      return { value: key, label: `${monthNames[(m || 1) - 1]} ${y}` };
    });
  }, [students]);

  const filteredAndSorted = useMemo(() => {
    const filtered = filterStudents(students, filters);
    return sortStudents(filtered, sortField, sortDirection);
  }, [students, filters, sortField, sortDirection]);

  const pageSize = settings.pageSize || 8;
  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, currentPage, pageSize]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleFilterChange = (next: Partial<StudentFilterState>) => {
    setFilters((prev) => ({ ...prev, ...next }));
    if (next.search !== undefined) {
      setGlobalSearch(next.search);
    }
    setPage(1);
  };

  const handleResetFilters = () => {
    setFilters({ search: '', course: 'ALL', status: 'ALL', enrollmentDate: '' });
    setGlobalSearch('');
    setPage(1);
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    const visibleIds = paginatedStudents.map((s) => s.id);
    const allSelected = visibleIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const startIndex = filteredAndSorted.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, filteredAndSorted.length);

  return (
    <div className="space-y-6 page-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#151B3A] dark:text-[#F1F5F9]">
            Students
          </h1>
          <p className="mt-1 text-sm text-[#646D8F] dark:text-[#94A3B8]">
            Manage and view all registered students.
          </p>
        </div>

        <Button
          size="lg"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => navigate('/register')}
        >
          Add New Student
        </Button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Students"
          value={stats.totalStudents}
          sublabel={`${trend[trend.length - 1]?.newEnrollments ?? 0} this mo`}
          icon={<Users className="w-5 h-5" />}
          accent="blue"
          sparkline={trend.map((p) => p.totalStudents)}
        />
        <StatCard
          label="Active Students"
          value={stats.activeStudents}
          sublabel={`${stats.activeRate}% active`}
          icon={<CheckCircle2 className="w-5 h-5" />}
          accent="green"
          sparkline={trend.map((p) => p.activeStudents)}
        />
        <StatCard
          label="Graduated Students"
          value={stats.graduatedStudents}
          sublabel={`${stats.graduationRate}% rate`}
          icon={<GraduationCap className="w-5 h-5" />}
          accent="violet"
          sparkline={trend.map((p) => Math.max(0, p.totalStudents - p.activeStudents))}
        />
        <StatCard
          label="Total Courses"
          value={stats.totalCourses}
          sublabel="Active programs"
          icon={<BookOpen className="w-5 h-5" />}
          accent="amber"
          sparkline={[
            Math.max(1, stats.totalCourses - 2),
            Math.max(1, stats.totalCourses - 1),
            stats.totalCourses,
            stats.totalCourses,
          ]}
        />
      </div>

      {/* Directory Card */}
      <section className="surface-card rounded-2xl overflow-hidden">
        <div className="p-5 space-y-4">
          <StudentFilters
            filters={filters}
            availableCourses={availableCourses}
            availableMonths={availableMonths}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          {selectedIds.length > 0 && viewMode === 'table' ? (
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#F3F2FF] dark:bg-[#60A5FA]/12 border border-[#DCD8FF] dark:border-[#60A5FA]/30">
              <span className="text-xs font-semibold text-[#151B3A] dark:text-[#F1F5F9] tabular-nums">
                {selectedIds.length} student{selectedIds.length > 1 ? 's' : ''} selected
              </span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setSelectedIds([])}
                >
                  Clear Selection
                </Button>
                <Button
                  size="sm"
                  variant="danger-solid"
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  onClick={() => setBulkDeleteOpen(true)}
                >
                  Delete Selected
                </Button>
              </div>
            </div>
          ) : null}
        </div>

        {/* Content */}
        {students.length === 0 ? (
          <EmptyState
            icon={<Users className="w-6 h-6" />}
            title="No students registered"
            description="Your directory is currently empty. Register your first student to get started."
            actionLabel="Add New Student"
            onAction={() => navigate('/register')}
          />
        ) : filteredAndSorted.length === 0 ? (
          <EmptyState
            icon={<Search className="w-6 h-6" />}
            title="No students match your filters"
            description="Try a different search keyword, course, status, or enrollment month."
            actionLabel="Clear Filters"
            onAction={handleResetFilters}
          />
        ) : viewMode === 'table' ? (
          <StudentTable
            students={paginatedStudents}
            selectedIds={selectedIds}
            onToggleSelect={handleToggleSelect}
            onToggleSelectAll={handleToggleSelectAll}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
            onDelete={(student) => setDeleteTarget(student)}
          />
        ) : (
          <div className="p-5 pt-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {paginatedStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onDelete={(target) => setDeleteTarget(target)}
              />
            ))}
          </div>
        )}

        {/* Pagination Footer */}
        {filteredAndSorted.length > 0 ? (
          <div className="px-5 py-4 border-t border-[#EFF1F8] dark:border-[#303947] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-medium text-[#646D8F] dark:text-[#94A3B8] tabular-nums">
              Showing {startIndex}&ndash;{endIndex} of {filteredAndSorted.length} student
              {filteredAndSorted.length === 1 ? '' : 's'}
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="w-8 h-8 rounded-lg border border-[#DCE0EE] dark:border-[#303947] dark:bg-[#222A36] inline-flex items-center justify-center text-[#394263] dark:text-[#94A3B8] hover:bg-[#F5F5FF] dark:hover:bg-[#252E3B] dark:hover:text-[#F1F5F9] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  aria-label={`Page ${num}`}
                  aria-current={num === currentPage ? 'page' : undefined}
                  className={`min-w-[32px] h-8 px-2 rounded-lg text-xs font-semibold tabular-nums cursor-pointer ${
                    num === currentPage
                      ? 'bg-[#5546F5] text-white shadow-sm dark:bg-[#60A5FA] dark:text-[#0B0E13]'
                      : 'border border-[#DCE0EE] dark:border-[#303947] dark:bg-[#222A36] text-[#394263] dark:text-[#94A3B8] hover:bg-[#F5F5FF] dark:hover:bg-[#252E3B] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {num}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                className="w-8 h-8 rounded-lg border border-[#DCE0EE] dark:border-[#303947] dark:bg-[#222A36] inline-flex items-center justify-center text-[#394263] dark:text-[#94A3B8] hover:bg-[#F5F5FF] dark:hover:bg-[#252E3B] dark:hover:text-[#F1F5F9] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : null}
      </section>

      {/* Single delete confirmation */}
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
            setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget.id));
            setDeleteTarget(null);
          }
        }}
      />

      {/* Bulk delete confirmation */}
      <ConfirmDialog
        open={bulkDeleteOpen}
        title="Delete selected students?"
        message={`Are you sure you want to delete ${selectedIds.length} selected student record${selectedIds.length > 1 ? 's' : ''}? This action cannot be undone.`}
        confirmLabel={`Delete ${selectedIds.length} Record${selectedIds.length > 1 ? 's' : ''}`}
        onCancel={() => setBulkDeleteOpen(false)}
        onConfirm={() => {
          deleteStudentsBulk(selectedIds);
          setSelectedIds([]);
          setBulkDeleteOpen(false);
        }}
      />
    </div>
  );
}
