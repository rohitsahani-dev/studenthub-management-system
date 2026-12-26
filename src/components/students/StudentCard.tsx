import { Calendar, Eye, Mail, Pencil, Phone, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Student } from '../../types/student';
import {
  formatDisplayDate,
  getCourseTone,
  getStatusTone,
} from '../../utils/studentHelpers';
import { Avatar } from '../common/Avatar';

interface StudentCardProps {
  student: Student;
  onDelete: (student: Student) => void;
}

export function StudentCard({ student, onDelete }: StudentCardProps) {
  return (
    <article className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#5546F5]/40 dark:hover:border-[#60A5FA]/50 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link to={`/students/${student.id}`} className="flex items-center gap-3 min-w-0">
            <Avatar name={student.fullName} src={student.avatarUrl} size="lg" />
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#151B3A] dark:text-[#F1F5F9] truncate hover:text-[#5546F5] dark:hover:text-[#60A5FA]">
                {student.fullName}
              </h3>
              <p className="font-mono text-[11px] text-[#737B9B] dark:text-[#94A3B8] tabular-nums">
                {student.id}
              </p>
            </div>
          </Link>
          <span
            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold shrink-0 ${getStatusTone(
              student.status
            )}`}
          >
            {student.status}
          </span>
        </div>

        <div className="mt-4 space-y-2 text-xs text-[#4E577A] dark:text-[#94A3B8]">
          <p className="flex items-center gap-2 truncate">
            <Mail className="w-3.5 h-3.5 text-[#737B9B] dark:text-[#94A3B8] shrink-0" />
            <span className="truncate">{student.email}</span>
          </p>
          <p className="flex items-center gap-2 font-mono tabular-nums">
            <Phone className="w-3.5 h-3.5 text-[#737B9B] dark:text-[#94A3B8] shrink-0" />
            <span>{student.phone}</span>
          </p>
          <p className="flex items-center gap-2 tabular-nums">
            <Calendar className="w-3.5 h-3.5 text-[#737B9B] dark:text-[#94A3B8] shrink-0" />
            <span>Enrolled {formatDisplayDate(student.enrollmentDate)}</span>
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-[#EFF1F8] dark:border-[#303947] flex items-center justify-between gap-2">
        <span
          className={`px-2.5 py-1 rounded-md text-xs font-semibold ${getCourseTone(
            student.course
          )}`}
        >
          {student.course}
        </span>

        <div className="flex items-center gap-1.5">
          <Link
            to={`/students/${student.id}`}
            aria-label={`View ${student.fullName}`}
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#5546F5] dark:text-[#60A5FA] bg-[#EEF0FF]/70 dark:bg-[#60A5FA]/15 hover:bg-[#5546F5] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0E13]"
          >
            <Eye className="w-4 h-4" />
          </Link>
          <Link
            to={`/students/${student.id}/edit`}
            aria-label={`Edit ${student.fullName}`}
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#3B5BDB] dark:text-[#2DD4BF] bg-sky-50 dark:bg-[#2DD4BF]/15 hover:bg-sky-600 hover:text-white dark:hover:bg-[#2DD4BF] dark:hover:text-[#0B0E13]"
          >
            <Pencil className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onDelete(student)}
            aria-label={`Delete ${student.fullName}`}
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#EF4444] dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15 hover:bg-[#EF4444] hover:text-white dark:hover:bg-rose-500 dark:hover:text-white cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
