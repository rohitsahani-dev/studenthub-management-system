import type {
  SortDirection,
  SortField,
  Student,
  StudentFilterState,
  StudentStatus,
} from '../types/student';

export function generateNextStudentId(students: Student[]): string {
  const maxNum = students.reduce((max, student) => {
    const match = /^STU(\d+)$/i.exec(student.id.trim());
    if (!match) return max;
    const parsed = Number.parseInt(match[1], 10);
    return Number.isFinite(parsed) && parsed > max ? parsed : max;
  }, 0);

  return `STU${String(maxNum + 1).padStart(3, '0')}`;
}

export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  graduatedStudents: number;
  totalCourses: number;
  activeRate: number;
  graduationRate: number;
  onLeaveStudents: number;
  inactiveStudents: number;
}

export function calculateDashboardStats(students: Student[]): DashboardStats {
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === 'Active').length;
  const graduatedStudents = students.filter((s) => s.status === 'Graduated').length;
  const onLeaveStudents = students.filter((s) => s.status === 'On Leave').length;
  const inactiveStudents = students.filter((s) => s.status === 'Inactive').length;
  const uniqueCourses = new Set(students.map((s) => s.course.trim()).filter(Boolean));

  return {
    totalStudents,
    activeStudents,
    graduatedStudents,
    totalCourses: uniqueCourses.size,
    activeRate: totalStudents ? Math.round((activeStudents / totalStudents) * 100) : 0,
    graduationRate: totalStudents ? Math.round((graduatedStudents / totalStudents) * 100) : 0,
    onLeaveStudents,
    inactiveStudents,
  };
}

export interface TrendPoint {
  label: string;
  monthKey: string;
  totalStudents: number;
  activeStudents: number;
  newEnrollments: number;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function getEnrollmentTrend(
  students: Student[],
  monthsCount: 6 | 12 | 'all' = 12,
  referenceDate: Date = new Date(2026, 11, 23)
): TrendPoint[] {
  if (students.length === 0) return [];

  const buckets: Array<{ year: number; month: number; key: string; label: string }> = [];
  const count = monthsCount === 'all' ? 12 : monthsCount;

  if (monthsCount === 'all') {
    const earliest = students
      .map((s) => s.enrollmentDate)
      .filter(Boolean)
      .sort()[0];
    const startYear = earliest ? Number.parseInt(earliest.slice(0, 4), 10) : referenceDate.getFullYear();
    const startMonth = earliest ? Number.parseInt(earliest.slice(5, 7), 10) - 1 : 0;
    const totalMonths =
      (referenceDate.getFullYear() - startYear) * 12 + (referenceDate.getMonth() - startMonth) + 1;
    const span = Math.max(6, Math.min(24, totalMonths));
    for (let i = span - 1; i >= 0; i -= 1) {
      const d = new Date(referenceDate.getFullYear(), referenceDate.getMonth() - i, 1);
      const y = d.getFullYear();
      const m = d.getMonth();
      buckets.push({
        year: y,
        month: m,
        key: `${y}-${String(m + 1).padStart(2, '0')}`,
        label: span > 12 ? `${MONTH_NAMES[m]} '${String(y).slice(-2)}` : MONTH_NAMES[m],
      });
    }
  } else {
    for (let i = count - 1; i >= 0; i -= 1) {
      const d = new Date(referenceDate.getFullYear(), referenceDate.getMonth() - i, 1);
      const y = d.getFullYear();
      const m = d.getMonth();
      buckets.push({
        year: y,
        month: m,
        key: `${y}-${String(m + 1).padStart(2, '0')}`,
        label: MONTH_NAMES[m],
      });
    }
  }

  return buckets.map((bucket) => {
    const enrolledByEnd = students.filter((s) => s.enrollmentDate.slice(0, 7) <= bucket.key);
    const activeByEnd = enrolledByEnd.filter((s) => s.status === 'Active');
    const newInMonth = students.filter((s) => s.enrollmentDate.slice(0, 7) === bucket.key);

    return {
      label: bucket.label,
      monthKey: bucket.key,
      totalStudents: enrolledByEnd.length,
      activeStudents: activeByEnd.length,
      newEnrollments: newInMonth.length,
    };
  });
}

export interface CourseDistributionItem {
  course: string;
  total: number;
  active: number;
  graduated: number;
  other: number;
}

export function getCourseDistribution(students: Student[]): CourseDistributionItem[] {
  const map = new Map<string, CourseDistributionItem>();

  for (const student of students) {
    const key = student.course.trim() || 'Unassigned';
    const existing = map.get(key) ?? {
      course: key,
      total: 0,
      active: 0,
      graduated: 0,
      other: 0,
    };
    existing.total += 1;
    if (student.status === 'Active') {
      existing.active += 1;
    } else if (student.status === 'Graduated') {
      existing.graduated += 1;
    } else {
      existing.other += 1;
    }
    map.set(key, existing);
  }

  return Array.from(map.values()).sort((a, b) => b.total - a.total || a.course.localeCompare(b.course));
}

export interface StatusDistributionItem {
  status: StudentStatus;
  count: number;
  color: string;
}

const STATUS_COLORS: Record<StudentStatus, string> = {
  Active: '#16A36A',
  Graduated: '#5546F5',
  'On Leave': '#F59E0B',
  Inactive: '#94A3B8',
};

export function getStatusDistribution(students: Student[]): StatusDistributionItem[] {
  const counts: Record<StudentStatus, number> = {
    Active: 0,
    Graduated: 0,
    'On Leave': 0,
    Inactive: 0,
  };

  for (const student of students) {
    if (student.status in counts) {
      counts[student.status] += 1;
    }
  }

  return (Object.keys(counts) as StudentStatus[])
    .map((status) => ({
      status,
      count: counts[status],
      color: STATUS_COLORS[status],
    }))
    .filter((item) => item.count > 0);
}

export function filterStudents(students: Student[], filters: StudentFilterState): Student[] {
  const query = filters.search.trim().toLowerCase();

  return students.filter((student) => {
    if (query) {
      const matches =
        student.fullName.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.phone.toLowerCase().includes(query) ||
        student.course.toLowerCase().includes(query);
      if (!matches) return false;
    }

    if (filters.course && filters.course !== 'ALL' && student.course !== filters.course) {
      return false;
    }

    if (filters.status && filters.status !== 'ALL' && student.status !== filters.status) {
      return false;
    }

    if (filters.enrollmentDate) {
      if (filters.enrollmentDate.length === 7) {
        if (!student.enrollmentDate.startsWith(filters.enrollmentDate)) return false;
      } else if (student.enrollmentDate !== filters.enrollmentDate) {
        return false;
      }
    }

    return true;
  });
}

export function sortStudents(
  students: Student[],
  field: SortField,
  direction: SortDirection
): Student[] {
  const multiplier = direction === 'asc' ? 1 : -1;
  return [...students].sort((a, b) => {
    const valA = a[field] ?? '';
    const valB = b[field] ?? '';
    return String(valA).localeCompare(String(valB), undefined, { numeric: true, sensitivity: 'base' }) * multiplier;
  });
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const AVATAR_PALETTES = [
  'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
  'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
  'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300',
  'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
];

export function getAvatarPalette(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
  }
  return AVATAR_PALETTES[Math.abs(hash) % AVATAR_PALETTES.length];
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—';
  const datePart = isoDate.slice(0, 10);
  const [y, m, d] = datePart.split('-').map((n) => Number.parseInt(n, 10));
  if (!y || !m || !d) return isoDate;
  return `${MONTH_NAMES[m - 1]} ${d}, ${y}`;
}

export function formatDateTime(isoString: string): string {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  const month = MONTH_NAMES[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${month} ${day}, ${year} · ${hours}:${minutes} ${ampm}`;
}

export function getCourseTone(course: string): string {
  const tones: Record<string, string> = {
    BCA: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
    'BSc CS': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    BIT: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    BBA: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    'BSc IT': 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    BIM: 'bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300',
    BBS: 'bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
    MBA: 'bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-500/15 dark:text-fuchsia-300',
  };
  return tones[course] ?? 'bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300';
}

export function getStatusTone(status: StudentStatus): string {
  const tones: Record<StudentStatus, string> = {
    Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    Graduated: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    'On Leave': 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    Inactive: 'bg-slate-100 text-slate-600 dark:bg-slate-500/20 dark:text-slate-300',
  };
  return tones[status] ?? tones.Inactive;
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return /[",\n]/.test(safe) ? `"${safe}"` : safe;
}

export function buildStudentsCsv(students: Student[]): string {
  const headers = [
    'ID',
    'Full Name',
    'Email',
    'Phone',
    'Date of Birth',
    'Gender',
    'Course',
    'Status',
    'Enrollment Date',
    'Address',
  ];
  const rows = students.map((s) =>
    [
      s.id,
      s.fullName,
      s.email,
      s.phone,
      s.dateOfBirth,
      s.gender,
      s.course,
      s.status,
      s.enrollmentDate,
      s.address,
    ]
      .map((cell) => escapeCsvCell(String(cell ?? '')))
      .join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}
