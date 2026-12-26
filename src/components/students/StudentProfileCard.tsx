import { Calendar, Camera, GraduationCap } from 'lucide-react';
import { useRef, type ChangeEvent } from 'react';
import { useStudents } from '../../context/StudentContext';
import type { Student } from '../../types/student';
import { formatDisplayDate, getStatusTone } from '../../utils/studentHelpers';
import { Avatar } from '../common/Avatar';

interface StudentProfileCardProps {
  student: Student;
  onUploadAvatar: (dataUrl: string) => void;
}

export function StudentProfileCard({ student, onUploadAvatar }: StudentProfileCardProps) {
  const { addToast } = useStudents();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast('error', 'Invalid file type', 'Please select an image file (PNG, JPG, or WebP).');
      e.target.value = '';
      return;
    }
    if (file.size > 1_500_000) {
      addToast('error', 'File too large', 'Please choose an image smaller than 1.5 MB.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <section className="surface-card rounded-2xl overflow-hidden flex flex-col h-full">
      {/* Curved header band */}
      <div className="relative h-28 bg-gradient-to-br from-[#8170FF] via-[#6857F5] to-[#B4ACFF] dark:from-[#1E293B] dark:via-[#192334] dark:to-[#222A36]">
        <svg
          viewBox="0 0 400 60"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-10 text-white dark:text-[#191F29]"
          aria-hidden="true"
        >
          <path d="M0 38 Q200 0 400 38 L400 60 L0 60 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Avatar + identity */}
      <div className="px-6 pb-6 -mt-16 flex flex-col items-center text-center flex-1">
        <div className="relative">
          <Avatar
            name={student.fullName}
            src={student.avatarUrl}
            size="xl"
            className="ring-4 ring-white dark:ring-[#191F29] shadow-md"
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Upload student profile photo"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Upload profile photo"
            aria-label="Upload profile photo"
            className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#151B3A] dark:bg-[#222A36] hover:bg-[#5546F5] dark:hover:bg-[#60A5FA] text-white dark:text-[#F1F5F9] dark:hover:text-[#0B0E13] border-2 border-white dark:border-[#191F29] flex items-center justify-center shadow-md cursor-pointer"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        <h2 className="mt-4 text-xl font-bold text-[#151B3A] dark:text-[#F1F5F9]">
          {student.fullName}
        </h2>

        <span
          className={`mt-2 inline-flex px-3 py-1 rounded-md text-xs font-semibold ${getStatusTone(
            student.status
          )}`}
        >
          {student.status}
        </span>

        <p className="mt-2 font-mono text-xs font-semibold text-[#5A6282] dark:text-[#94A3B8] bg-[#F3F4FC] dark:bg-[#222A36] px-2.5 py-1 rounded-md tabular-nums">
          {student.id}
        </p>

        {/* Academic quick stats */}
        <div className="mt-5 pt-4 w-full border-t border-[#EFF1F8] dark:border-[#303947] grid grid-cols-2 divide-x divide-[#EFF1F8] dark:divide-[#303947]">
          <div className="px-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#151B3A] dark:text-[#F1F5F9]">
              <GraduationCap className="w-4 h-4 text-[#5546F5] dark:text-[#60A5FA]" />
              <span>{student.course}</span>
            </div>
            <p className="mt-0.5 text-xs text-[#646D8F] dark:text-[#94A3B8]">Course</p>
          </div>

          <div className="px-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#151B3A] dark:text-[#F1F5F9] tabular-nums">
              <Calendar className="w-4 h-4 text-[#5546F5] dark:text-[#60A5FA]" />
              <span className="truncate">{formatDisplayDate(student.enrollmentDate)}</span>
            </div>
            <p className="mt-0.5 text-xs text-[#646D8F] dark:text-[#94A3B8]">Enrolled</p>
          </div>
        </div>

        {/* Motto quote box */}
        <blockquote className="mt-5 w-full rounded-xl bg-[#F5F6FC] dark:bg-[#222A36] px-4 py-3.5 text-xs italic text-[#4E577A] dark:text-[#94A3B8]">
          &ldquo;Dream big, learn more, achieve more.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
