import { ArrowLeft, Pencil, User } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { StudentForm } from '../components/students/StudentForm';
import { useStudents } from '../context/StudentContext';
import type { StudentFormValues } from '../types/student';

export function EditStudent() {
  const { id } = useParams<{ id: string }>();
  const { students, getStudentById, updateStudent } = useStudents();
  const navigate = useNavigate();

  const student = id ? getStudentById(id) : undefined;

  if (!student) {
    return (
      <div className="surface-card rounded-2xl p-8 page-enter">
        <EmptyState
          icon={<User className="w-6 h-6" />}
          title="Student not found"
          description="We could not locate the student record you tried to edit."
          actionLabel="Back to Students"
          onAction={() => navigate('/students')}
        />
      </div>
    );
  }

  const initialValues: StudentFormValues = {
    fullName: student.fullName,
    email: student.email,
    phone: student.phone,
    dateOfBirth: student.dateOfBirth,
    gender: student.gender,
    address: student.address,
    course: student.course,
    enrollmentDate: student.enrollmentDate,
    status: student.status,
    avatarUrl: student.avatarUrl,
  };

  const handleSubmit = (values: StudentFormValues) => {
    const updated = updateStudent(student.id, values);
    if (updated) {
      navigate(`/students/${updated.id}`);
    }
  };

  return (
    <div className="space-y-5 page-enter">
      <div>
        <Link
          to={`/students/${student.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A6282] dark:text-[#94A3B8] hover:text-[#5546F5] dark:hover:text-[#60A5FA]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Student Profile</span>
        </Link>

        <div className="mt-3 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#EAE8FF] dark:bg-[#60A5FA]/15 text-[#5546F5] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
            <Pencil className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#151B3A] dark:text-[#F1F5F9]">
              Edit Student
            </h1>
            <p className="text-sm text-[#646D8F] dark:text-[#94A3B8]">
              Update information for {student.fullName}{' '}
              <span className="font-mono text-xs font-semibold text-[#5546F5] dark:text-[#60A5FA]">
                ({student.id})
              </span>
              . Student ID remains unchanged.
            </p>
          </div>
        </div>
      </div>

      <StudentForm
        key={student.id}
        mode="edit"
        initialValues={initialValues}
        existingStudents={students}
        editingStudentId={student.id}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
