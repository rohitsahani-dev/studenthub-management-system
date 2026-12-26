import { ArrowLeft, UserPlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { StudentForm } from '../components/students/StudentForm';
import { useStudents } from '../context/StudentContext';
import type { StudentFormValues } from '../types/student';
import { getTodayIsoDate } from '../utils/validation';

export function RegisterStudent() {
  const { students, addStudent } = useStudents();
  const navigate = useNavigate();

  const initialValues: StudentFormValues = {
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    course: 'BCA',
    enrollmentDate: getTodayIsoDate(),
    status: 'Active',
  };

  const handleSubmit = (values: StudentFormValues) => {
    const created = addStudent(values);
    navigate(`/students/${created.id}`);
  };

  return (
    <div className="space-y-5 page-enter">
      <div>
        <Link
          to="/students"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A6282] dark:text-[#94A3B8] hover:text-[#5546F5] dark:hover:text-[#60A5FA]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Students</span>
        </Link>

        <div className="mt-3 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#EAE8FF] dark:bg-[#60A5FA]/15 text-[#5546F5] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
            <UserPlus className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#151B3A] dark:text-[#F1F5F9]">
              Student Registration
            </h1>
            <p className="text-sm text-[#646D8F] dark:text-[#94A3B8]">
              Fill in the details to register a new student.
            </p>
          </div>
        </div>
      </div>

      <StudentForm
        mode="create"
        initialValues={initialValues}
        existingStudents={students}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
