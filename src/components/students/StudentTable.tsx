import { ArrowDown, ArrowUp, ArrowUpDown, Eye, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SortDirection, SortField, Student } from '../../types/student';
import {
  formatDisplayDate,
  getCourseTone,
  getStatusTone,
} from '../../utils/studentHelpers';
import { Avatar } from '../common/Avatar';

interface StudentTableProps {
  students: Student[];
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  onToggleSelectAll?: () => void;
  sortField?: SortField;
  sortDirection?: SortDirection;
  onSort?: (field: SortField) => void;
  onDelete: (student: Student) => void;
  showCheckboxes?: boolean;
  compactIdColumn?: boolean;
}

function SortIcon({
  field,
  activeField,
  direction,
}: {
  field: SortField;
  activeField?: SortField;
  direction?: SortDirection;
}) {
  if (activeField !== field) {
    return <ArrowUpDown className="w-3.5 h-3.5 text-[#9AA2BF] dark:text-[#94A3B8]/70" />;
  }
  return direction === 'asc' ? (
    <ArrowUp className="w-3.5 h-3.5 text-[#5546F5] dark:text-[#60A5FA]" />
  ) : (
    <ArrowDown className="w-3.5 h-3.5 text-[#5546F5] dark:text-[#60A5FA]" />
  );
}

export function StudentTable({
  students,
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
  sortField,
  sortDirection,
  onSort,
  onDelete,
  showCheckboxes = true,
  compactIdColumn = false,
}: StudentTableProps) {
  const allSelected =
    students.length > 0 && students.every((student) => selectedIds.includes(student.id));
  const someSelected =
    !allSelected && students.some((student) => selectedIds.includes(student.id));

  const renderHeaderButton = (field: SortField, label: string) => {
    if (!onSort) {
      return <span>{label}</span>;
    }
    return (
      <button
        type="button"
        onClick={() => onSort(field)}
        className="inline-flex items-center gap-1.5 hover:text-[#151B3A] dark:hover:text-[#F1F5F9] cursor-pointer whitespace-nowrap"
      >
        <span>{label}</span>
        <SortIcon field={field} activeField={sortField} direction={sortDirection} />
      </button>
    );
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[780px]">
        <thead>
          <tr className="bg-[#F4F5FC] dark:bg-[#222A36] text-xs font-semibold text-[#5A6282] dark:text-[#94A3B8] border-y border-[#E5E7F2] dark:border-[#303947]">
            {showCheckboxes ? (
              <th className="py-3 pl-4 pr-2 w-10">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someSelected;
                  }}
                  onChange={() => onToggleSelectAll?.()}
                  aria-label="Select all students on this page"
                  className="w-4 h-4 rounded border-[#CBD1E6] text-[#5546F5] focus:ring-[#5546F5] cursor-pointer accent-[#5546F5] dark:accent-[#60A5FA]"
                />
              </th>
            ) : null}
            {compactIdColumn ? (
              <th className="py-3 px-4 whitespace-nowrap">
                {renderHeaderButton('id', 'ID')}
              </th>
            ) : null}
            <th className="py-3 px-4 whitespace-nowrap">
              {renderHeaderButton('fullName', 'Student')}
            </th>
            <th className="py-3 px-4 whitespace-nowrap">Email</th>
            <th className="py-3 px-4 whitespace-nowrap">Phone</th>
            <th className="py-3 px-4 whitespace-nowrap">
              {renderHeaderButton('course', 'Course')}
            </th>
            <th className="py-3 px-4 whitespace-nowrap">
              {renderHeaderButton('status', 'Status')}
            </th>
            <th className="py-3 px-4 whitespace-nowrap">
              {renderHeaderButton('enrollmentDate', 'Enrollment Date')}
            </th>
            <th className="py-3 pl-4 pr-4 text-right whitespace-nowrap">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EFF1F8] dark:divide-[#303947] text-sm">
          {students.map((student) => {
            const isSelected = selectedIds.includes(student.id);
            return (
              <tr
                key={student.id}
                className={`transition-colors ${
                  isSelected
                    ? 'bg-[#F3F2FF] dark:bg-[#60A5FA]/10'
                    : 'hover:bg-[#F9FAFF] dark:hover:bg-[#252E3B]'
                }`}
              >
                {showCheckboxes ? (
                  <td className="py-3 pl-4 pr-2">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelect?.(student.id)}
                      aria-label={`Select ${student.fullName}`}
                      className="w-4 h-4 rounded border-[#CBD1E6] text-[#5546F5] focus:ring-[#5546F5] cursor-pointer accent-[#5546F5] dark:accent-[#60A5FA]"
                    />
                  </td>
                ) : null}

                {compactIdColumn ? (
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-[#151B3A] dark:text-[#F1F5F9] tabular-nums whitespace-nowrap">
                    {student.id}
                  </td>
                ) : null}

                <td className="py-3 px-4">
                  <Link
                    to={`/students/${student.id}`}
                    className="flex items-center gap-3 group min-w-[180px]"
                  >
                    <Avatar name={student.fullName} src={student.avatarUrl} size="md" />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#151B3A] dark:text-[#F1F5F9] group-hover:text-[#5546F5] dark:group-hover:text-[#60A5FA] truncate">
                        {student.fullName}
                      </p>
                      {!compactIdColumn ? (
                        <p className="font-mono text-[11px] text-[#737B9B] dark:text-[#94A3B8] tabular-nums">
                          {student.id}
                        </p>
                      ) : null}
                    </div>
                  </Link>
                </td>

                <td className="py-3 px-4 text-[#4E577A] dark:text-[#94A3B8] max-w-[210px] truncate">
                  {student.email}
                </td>

                <td className="py-3 px-4 font-mono text-xs text-[#4E577A] dark:text-[#94A3B8] tabular-nums whitespace-nowrap">
                  {student.phone}
                </td>

                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${getCourseTone(
                      student.course
                    )}`}
                  >
                    {student.course}
                  </span>
                </td>

                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${getStatusTone(
                      student.status
                    )}`}
                  >
                    {student.status}
                  </span>
                </td>

                <td className="py-3 px-4 text-[#4E577A] dark:text-[#94A3B8] tabular-nums whitespace-nowrap">
                  {formatDisplayDate(student.enrollmentDate)}
                </td>

                <td className="py-3 pl-4 pr-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      to={`/students/${student.id}`}
                      aria-label={`View ${student.fullName}`}
                      title={`View ${student.fullName}`}
                      className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#5546F5] dark:text-[#60A5FA] bg-[#EEF0FF]/70 dark:bg-[#60A5FA]/15 hover:bg-[#5546F5] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0E13]"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/students/${student.id}/edit`}
                      aria-label={`Edit ${student.fullName}`}
                      title={`Edit ${student.fullName}`}
                      className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#3B5BDB] dark:text-[#2DD4BF] bg-sky-50 dark:bg-[#2DD4BF]/15 hover:bg-sky-600 hover:text-white dark:hover:bg-[#2DD4BF] dark:hover:text-[#0B0E13]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(student)}
                      aria-label={`Delete ${student.fullName}`}
                      title={`Delete ${student.fullName}`}
                      className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#EF4444] dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15 hover:bg-[#EF4444] hover:text-white dark:hover:bg-rose-500 dark:hover:text-white cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
