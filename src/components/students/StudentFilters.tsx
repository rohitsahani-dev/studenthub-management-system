import { ChevronDown, LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { STATUS_OPTIONS, type StudentFilterState } from '../../types/student';

interface StudentFiltersProps {
  filters: StudentFilterState;
  availableCourses: string[];
  availableMonths?: Array<{ value: string; label: string }>;
  viewMode: 'table' | 'grid';
  onViewModeChange: (mode: 'table' | 'grid') => void;
  onChange: (next: Partial<StudentFilterState>) => void;
  onReset: () => void;
  showViewToggle?: boolean;
  showDateFilter?: boolean;
  compact?: boolean;
}

export function StudentFilters({
  filters,
  availableCourses,
  availableMonths = [],
  viewMode,
  onViewModeChange,
  onChange,
  onReset,
  showViewToggle = true,
  showDateFilter = true,
  compact = false,
}: StudentFiltersProps) {
  const hasActiveFilters =
    Boolean(filters.search.trim()) ||
    filters.course !== 'ALL' ||
    filters.status !== 'ALL' ||
    Boolean(filters.enrollmentDate);

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      {/* Search input */}
      <div className={`relative flex-1 ${compact ? 'max-w-xs' : 'max-w-md'} min-w-0`}>
        <label
          htmlFor={compact ? 'dashboard-table-search' : 'students-table-search'}
          className="sr-only"
        >
          Search students by name, email, ID, phone, or course
        </label>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#737B9B] dark:text-[#94A3B8]" />
        <input
          id={compact ? 'dashboard-table-search' : 'students-table-search'}
          type="search"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          placeholder={
            compact
              ? 'Search students...'
              : 'Search by name, email, ID, phone, or course...'
          }
          className="w-full h-10 pl-10 pr-3.5 rounded-xl border border-[#DCE0EE] dark:border-[#303947] bg-white dark:bg-[#222A36] text-sm text-[#151B3A] dark:text-[#F1F5F9] placeholder:text-[#868EAC] dark:placeholder:text-[#94A3B8]/65 focus:outline-none focus:border-[#5546F5] dark:focus:border-[#60A5FA] focus:ring-2 focus:ring-[#5546F5]/15 dark:focus:ring-[#60A5FA]/20"
        />
      </div>

      {/* Filters & Controls */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <label
            htmlFor={compact ? 'dash-course-filter' : 'students-course-filter'}
            className="sr-only"
          >
            Filter by course
          </label>
          <select
            id={compact ? 'dash-course-filter' : 'students-course-filter'}
            value={filters.course}
            onChange={(e) => onChange({ course: e.target.value })}
            className="h-10 appearance-none pl-3.5 pr-8 rounded-xl border border-[#DCE0EE] dark:border-[#303947] bg-white dark:bg-[#222A36] text-xs font-semibold text-[#151B3A] dark:text-[#F1F5F9] cursor-pointer focus:outline-none focus:border-[#5546F5] dark:focus:border-[#60A5FA]"
          >
            <option value="ALL" className="dark:bg-[#222A36] dark:text-[#F1F5F9]">All Courses</option>
            {availableCourses.map((course) => (
              <option key={course} value={course} className="dark:bg-[#222A36] dark:text-[#F1F5F9]">
                {course}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#737B9B] dark:text-[#94A3B8]" />
        </div>

        <div className="relative">
          <label
            htmlFor={compact ? 'dash-status-filter' : 'students-status-filter'}
            className="sr-only"
          >
            Filter by status
          </label>
          <select
            id={compact ? 'dash-status-filter' : 'students-status-filter'}
            value={filters.status}
            onChange={(e) => onChange({ status: e.target.value })}
            className="h-10 appearance-none pl-3.5 pr-8 rounded-xl border border-[#DCE0EE] dark:border-[#303947] bg-white dark:bg-[#222A36] text-xs font-semibold text-[#151B3A] dark:text-[#F1F5F9] cursor-pointer focus:outline-none focus:border-[#5546F5] dark:focus:border-[#60A5FA]"
          >
            <option value="ALL" className="dark:bg-[#222A36] dark:text-[#F1F5F9]">All Status</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status} className="dark:bg-[#222A36] dark:text-[#F1F5F9]">
                {status}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#737B9B] dark:text-[#94A3B8]" />
        </div>

        {showDateFilter ? (
          <div className="relative">
            <label htmlFor="students-date-filter" className="sr-only">
              Filter by enrollment month
            </label>
            <select
              id="students-date-filter"
              value={filters.enrollmentDate}
              onChange={(e) => onChange({ enrollmentDate: e.target.value })}
              className="h-10 appearance-none pl-3.5 pr-8 rounded-xl border border-[#DCE0EE] dark:border-[#303947] bg-white dark:bg-[#222A36] text-xs font-semibold text-[#151B3A] dark:text-[#F1F5F9] cursor-pointer focus:outline-none focus:border-[#5546F5] dark:focus:border-[#60A5FA]"
            >
              <option value="" className="dark:bg-[#222A36] dark:text-[#F1F5F9]">All Months</option>
              {availableMonths.map((month) => (
                <option key={month.value} value={month.value} className="dark:bg-[#222A36] dark:text-[#F1F5F9]">
                  {month.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#737B9B] dark:text-[#94A3B8]" />
          </div>
        ) : null}

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onReset}
            className="h-10 px-3 rounded-xl border border-[#DCE0EE] dark:border-[#303947] bg-[#F7F8FF] dark:bg-[#222A36] hover:bg-[#ECEFFE] dark:hover:bg-[#252E3B] text-xs font-semibold text-[#5546F5] dark:text-[#60A5FA] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        ) : null}

        {showViewToggle ? (
          <div
            className="inline-flex items-center p-1 rounded-xl bg-[#F0F2FA] dark:bg-[#222A36] border border-[#E5E7F2] dark:border-[#303947]"
            role="group"
            aria-label="Toggle view layout"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-label="Card grid view"
              aria-pressed={viewMode === 'grid'}
              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#5546F5] text-white shadow-sm dark:bg-[#60A5FA] dark:text-[#0B0E13]'
                  : 'text-[#646D8F] dark:text-[#94A3B8] hover:text-[#151B3A] dark:hover:text-[#F1F5F9] dark:hover:bg-[#252E3B]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              aria-label="Table list view"
              aria-pressed={viewMode === 'table'}
              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#5546F5] text-white shadow-sm dark:bg-[#60A5FA] dark:text-[#0B0E13]'
                  : 'text-[#646D8F] dark:text-[#94A3B8] hover:text-[#151B3A] dark:hover:text-[#F1F5F9] dark:hover:bg-[#252E3B]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
