import {
  ArrowLeft,
  ChevronRight,
  History,
  Home,
  MapPin,
  Pencil,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EducationIllustration } from '../components/common/EducationIllustration';
import { EmptyState } from '../components/common/EmptyState';
import { StudentProfileCard } from '../components/students/StudentProfileCard';
import { useStudents } from '../context/StudentContext';
import {
  formatDateTime,
  formatDisplayDate,
  getCourseTone,
  getStatusTone,
} from '../utils/studentHelpers';

export function StudentDetails() {
  const { id } = useParams<{ id: string }>();
  const { getStudentById, deleteStudent, updateStudentAvatar } = useStudents();
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const student = id ? getStudentById(id) : undefined;

  if (!student) {
    return (
      <div className="surface-card rounded-2xl p-8 page-enter">
        <EmptyState
          icon={<User className="w-6 h-6" />}
          title="Student not found"
          description="This student record may have been removed or the ID is invalid."
          actionLabel="Back to Students"
          onAction={() => navigate('/students')}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 page-enter">
      {/* Breadcrumb + Header */}
      <div className="space-y-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#646D8F] dark:text-[#94A3B8]">
          <Link to="/" className="hover:text-[#5546F5] dark:hover:text-[#60A5FA] inline-flex items-center">
            <Home className="w-3.5 h-3.5" />
            <span className="sr-only">Dashboard</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/students" className="hover:text-[#5546F5] dark:hover:text-[#60A5FA]">
            Students
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#151B3A] dark:text-[#F1F5F9] font-semibold">
            Student Details
          </span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#151B3A] dark:text-[#F1F5F9]">
              Student Details
            </h1>
            <p className="mt-1 text-sm text-[#646D8F] dark:text-[#94A3B8]">
              View and manage detailed information about the student.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => navigate('/students')}
            >
              Back to Students
            </Button>
            <Button
              leftIcon={<Pencil className="w-4 h-4" />}
              onClick={() => navigate(`/students/${student.id}/edit`)}
            >
              Edit Profile
            </Button>
            <Button
              variant="danger"
              leftIcon={<Trash2 className="w-4 h-4" />}
              onClick={() => setConfirmDelete(true)}
            >
              Delete Student
            </Button>
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        {/* Left Profile Card */}
        <div className="xl:col-span-4">
          <StudentProfileCard
            student={student}
            onUploadAvatar={(dataUrl) => updateStudentAvatar(student.id, dataUrl)}
          />
        </div>

        {/* Right Info Sections */}
        <div className="xl:col-span-8 flex flex-col gap-5">
          {/* Personal Information */}
          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#EFF1F8] dark:border-[#303947]">
              <User className="w-4.5 h-4.5 text-[#5546F5] dark:text-[#60A5FA]" />
              <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
                Personal Information
              </h2>
            </div>

            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#F3F4FA] dark:border-[#303947]">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Full Name</dt>
                <dd className="text-[#4E577A] dark:text-[#F1F5F9] text-right">{student.fullName}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#F3F4FA] dark:border-[#303947]">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Date of Birth</dt>
                <dd className="text-[#4E577A] dark:text-[#F1F5F9] tabular-nums text-right">
                  {formatDisplayDate(student.dateOfBirth)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#F3F4FA] dark:border-[#303947]">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Email Address</dt>
                <dd className="text-[#4E577A] dark:text-[#F1F5F9] truncate text-right">{student.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#F3F4FA] dark:border-[#303947]">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Gender</dt>
                <dd className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-sky-50 text-sky-700 dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]">
                  {student.gender}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Phone Number</dt>
                <dd className="font-mono text-xs text-[#4E577A] dark:text-[#F1F5F9] tabular-nums text-right">
                  {student.phone}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Course</dt>
                <dd
                  className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${getCourseTone(
                    student.course
                  )}`}
                >
                  {student.course}
                </dd>
              </div>
            </dl>
          </section>

          {/* Contact Information */}
          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#EFF1F8] dark:border-[#303947]">
              <MapPin className="w-4.5 h-4.5 text-[#5546F5] dark:text-[#60A5FA]" />
              <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
                Contact Information
              </h2>
            </div>

            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Address</dt>
                <dd className="text-[#4E577A] dark:text-[#F1F5F9] text-right">{student.address}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Enrollment Date</dt>
                <dd className="text-[#4E577A] dark:text-[#F1F5F9] tabular-nums text-right">
                  {formatDisplayDate(student.enrollmentDate)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Status Information */}
          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#EFF1F8] dark:border-[#303947]">
              <ShieldCheck className="w-4.5 h-4.5 text-[#5546F5] dark:text-[#60A5FA]" />
              <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
                Status Information
              </h2>
            </div>

            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Status</dt>
                <dd
                  className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${getStatusTone(
                    student.status
                  )}`}
                >
                  {student.status}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-semibold text-[#151B3A] dark:text-[#94A3B8]">Last Updated</dt>
                <dd className="text-[#4E577A] dark:text-[#F1F5F9] tabular-nums text-right">
                  {formatDateTime(student.updatedAt)}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      {/* Bottom Row: Recent Activity + Inspiration Banner */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <section className="xl:col-span-7 surface-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <History className="w-4.5 h-4.5 text-[#5546F5] dark:text-[#60A5FA]" />
            <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
              Recent Activity
            </h2>
          </div>

          {student.activityLog.length === 0 ? (
            <p className="text-sm text-[#646D8F] dark:text-[#94A3B8]">
              No activity recorded yet.
            </p>
          ) : (
            <ol className="relative pl-6 space-y-4 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-[#DCE0EE] dark:before:bg-[#303947]">
              {student.activityLog.map((entry) => (
                <li key={entry.id} className="relative">
                  <span className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-[#5546F5] dark:bg-[#60A5FA] ring-4 ring-[#F3F2FF] dark:ring-[#60A5FA]/20" />
                  <p className="text-sm font-semibold text-[#151B3A] dark:text-[#F1F5F9]">
                    {entry.action}
                  </p>
                  {entry.detail ? (
                    <p className="text-xs text-[#4E577A] dark:text-[#94A3B8] mt-0.5">
                      {entry.detail}
                    </p>
                  ) : null}
                  <p className="text-xs text-[#737B9B] dark:text-[#94A3B8]/80 mt-0.5 tabular-nums">
                    {formatDateTime(entry.timestamp)}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </section>

        <aside className="xl:col-span-5 rounded-2xl border border-[#DFE2F7] dark:border-[#303947] bg-gradient-to-br from-[#EFEFFF] via-[#F5F5FF] to-[#E2E5FF] dark:from-[#191F29] dark:via-[#191F29] dark:to-[#131820] p-6 flex items-center justify-between gap-4">
          <EducationIllustration className="w-32 h-28 shrink-0 hidden sm:block" />
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-[#151B3A] dark:text-[#F1F5F9] leading-snug">
              A bright future awaits!
            </h3>
            <p className="mt-1.5 text-sm text-[#5A6282] dark:text-[#94A3B8]">
              Keep going, {student.fullName.split(' ')[0]} is enrolled and progressing well in {student.course}.
            </p>
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete student record?"
        message={`Are you sure you want to permanently remove ${student.fullName} (${student.id})? This action cannot be undone.`}
        confirmLabel="Delete Student"
        onCancel={() => setConfirmDelete(false)}
        onConfirm={() => {
          deleteStudent(student.id);
          setConfirmDelete(false);
          navigate('/students');
        }}
      />
    </div>
  );
}
