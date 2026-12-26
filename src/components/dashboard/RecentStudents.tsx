import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Student } from '../../types/student';
import { formatDisplayDate, getCourseTone } from '../../utils/studentHelpers';
import { Avatar } from '../common/Avatar';
import { EmptyState } from '../common/EmptyState';

interface RecentStudentsProps {
  students: Student[];
}

export function RecentStudents({ students }: RecentStudentsProps) {
  const recent = [...students]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <section className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col h-full">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#EEF0FF] dark:bg-[#60A5FA]/15 text-[#5546F5] dark:text-[#60A5FA] flex items-center justify-center">
            <Zap className="w-4 h-4" />
          </div>
          <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
            Recently Registered
          </h2>
        </div>

        <Link
          to="/students"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#5546F5] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {recent.length === 0 ? (
        <EmptyState
          icon={<Zap className="w-5 h-5" />}
          title="No students yet"
          description="Newly registered students will appear here."
        />
      ) : (
        <ul className="divide-y divide-[#F0F2FA] dark:divide-[#303947] flex-1">
          {recent.map((student) => (
            <li key={student.id}>
              <Link
                to={`/students/${student.id}`}
                className="flex items-center justify-between gap-3 py-3 -mx-2 px-2 rounded-xl hover:bg-[#F7F8FF] dark:hover:bg-[#252E3B]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={student.fullName} src={student.avatarUrl} size="md" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#151B3A] dark:text-[#F1F5F9] truncate">
                      {student.fullName}
                    </p>
                    <p className="text-xs text-[#646D8F] dark:text-[#94A3B8] truncate">
                      {student.email}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${getCourseTone(
                      student.course
                    )}`}
                  >
                    {student.course}
                  </span>
                  <span className="text-[11px] text-[#737B9B] dark:text-[#94A3B8] tabular-nums whitespace-nowrap">
                    {formatDisplayDate(student.enrollmentDate)}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
