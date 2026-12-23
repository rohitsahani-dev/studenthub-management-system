import {
  AlertCircle,
  BarChart3,
  Calendar,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  User,
  UserPlus,
  Zap,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  COURSE_OPTIONS,
  GENDER_OPTIONS,
  STATUS_OPTIONS,
  type Student,
  type StudentFormErrors,
  type StudentFormValues,
} from '../../types/student';
import {
  getTodayIsoDate,
  isFormDirty,
  validateStudentForm,
} from '../../utils/validation';
import { Button } from '../common/Button';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EducationIllustration } from '../common/EducationIllustration';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

interface StudentFormProps {
  mode: 'create' | 'edit';
  initialValues: StudentFormValues;
  existingStudents: Student[];
  editingStudentId?: string;
  onSubmit: (values: StudentFormValues) => void;
}

export function StudentForm({
  mode,
  initialValues,
  existingStudents,
  editingStudentId,
  onSubmit,
}: StudentFormProps) {
  const [values, setValues] = useState<StudentFormValues>(initialValues);
  const [errors, setErrors] = useState<StudentFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const dirty = isFormDirty(values, initialValues);
  const todayIso = getTodayIsoDate();

  const updateField = <K extends keyof StudentFormValues>(
    field: K,
    value: StudentFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateStudentForm(
      values,
      existingStudents,
      editingStudentId,
      todayIso
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      onSubmit(values);
    } finally {
      window.setTimeout(() => setIsSubmitting(false), 300);
    }
  };

  const handleResetClick = () => {
    if (dirty) {
      setConfirmResetOpen(true);
    } else {
      setValues(initialValues);
      setErrors({});
    }
  };

  const handleConfirmReset = () => {
    setValues(initialValues);
    setErrors({});
    setConfirmResetOpen(false);
  };

  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Left: Form Surface */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="xl:col-span-8 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
        >
          <div className="space-y-6">
            {/* Personal Information */}
            <section>
              <div className="flex items-center gap-2.5 mb-4">
                <User className="w-4.5 h-4.5 text-[#5546F5] dark:text-[#988BFF]" />
                <h2 className="text-base font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                  Personal Information
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="fullName"
                  label="Full Name"
                  requiredMark
                  placeholder="Aarav Sharma"
                  leftIcon={<User className="w-4 h-4" />}
                  value={values.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  error={errors.fullName}
                />

                <Input
                  id="email"
                  type="email"
                  label="Email Address"
                  requiredMark
                  placeholder="student@bic.edu.np"
                  leftIcon={<Mail className="w-4 h-4" />}
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  error={errors.email}
                />

                <Input
                  id="phone"
                  type="tel"
                  label="Phone Number"
                  requiredMark
                  placeholder="+977 98XXXXXXXX"
                  leftIcon={<Phone className="w-4 h-4" />}
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  error={errors.phone}
                />

                <Input
                  id="dateOfBirth"
                  type="date"
                  label="Date of Birth"
                  requiredMark
                  max={todayIso}
                  leftIcon={<Calendar className="w-4 h-4" />}
                  value={values.dateOfBirth}
                  onChange={(e) => updateField('dateOfBirth', e.target.value)}
                  error={errors.dateOfBirth}
                />
              </div>

              {/* Gender selection */}
              <div className="mt-4 space-y-1.5">
                <span className="block text-sm font-semibold text-[#151B3A] dark:text-[#E8ECFF]">
                  Gender<span className="text-[#EF4444] ml-0.5">*</span>
                </span>
                <div
                  className="grid grid-cols-3 gap-2.5"
                  role="radiogroup"
                  aria-label="Gender"
                >
                  {GENDER_OPTIONS.map((option) => {
                    const selected = values.gender === option;
                    return (
                      <label
                        key={option}
                        className={`h-11 px-3 rounded-xl border flex items-center gap-2.5 text-sm font-medium cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#5546F5] bg-[#F3F2FF] dark:bg-[#5546F5]/15 text-[#151B3A] dark:text-white'
                            : errors.gender
                              ? 'border-[#EF4444] bg-white dark:bg-[#0F152E] text-[#4E577A] dark:text-slate-300'
                              : 'border-[#DCE0EE] dark:border-[#273156] bg-white dark:bg-[#0F152E] text-[#4E577A] dark:text-slate-300 hover:bg-[#F7F8FF] dark:hover:bg-[#182040]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="gender"
                          value={option}
                          checked={selected}
                          onChange={() => updateField('gender', option)}
                          className="accent-[#5546F5] w-4 h-4 cursor-pointer"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.gender ? (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626] dark:text-rose-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.gender}</span>
                  </p>
                ) : null}
              </div>
            </section>

            {/* Academic & Additional Details */}
            <section className="pt-5 border-t border-[#EFF1F8] dark:border-[#20294C]">
              <div className="flex items-center gap-2.5 mb-4">
                <GraduationCap className="w-4.5 h-4.5 text-[#5546F5] dark:text-[#988BFF]" />
                <h2 className="text-base font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                  Academic &amp; Additional Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  id="course"
                  label="Course"
                  requiredMark
                  placeholder="Select a course"
                  leftIcon={<GraduationCap className="w-4 h-4" />}
                  options={COURSE_OPTIONS.map((c) => ({ value: c, label: c }))}
                  value={values.course}
                  onChange={(e) => updateField('course', e.target.value)}
                  error={errors.course}
                />

                <Select
                  id="status"
                  label="Student Status"
                  requiredMark
                  options={STATUS_OPTIONS.map((s) => ({ value: s, label: s }))}
                  value={values.status}
                  onChange={(e) =>
                    updateField('status', e.target.value as StudentFormValues['status'])
                  }
                  error={errors.status}
                />

                <Input
                  id="enrollmentDate"
                  type="date"
                  label="Enrollment Date"
                  requiredMark
                  leftIcon={<Calendar className="w-4 h-4" />}
                  value={values.enrollmentDate}
                  onChange={(e) => updateField('enrollmentDate', e.target.value)}
                  error={errors.enrollmentDate}
                />

                <Input
                  id="address"
                  label="Residential Address"
                  requiredMark
                  placeholder="Biratnagar, Nepal"
                  leftIcon={<MapPin className="w-4 h-4" />}
                  value={values.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  error={errors.address}
                />
              </div>
            </section>
          </div>

          {/* Actions */}
          <div className="mt-7 pt-5 border-t border-[#EFF1F8] dark:border-[#20294C] grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              leftIcon={<UserPlus className="w-4 h-4" />}
              className="w-full"
            >
              {mode === 'create' ? 'Register Student' : 'Save Changes'}
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={handleResetClick}
              leftIcon={<RotateCcw className="w-4 h-4" />}
              className="w-full"
            >
              Reset Form
            </Button>
          </div>
        </form>

        {/* Right: Visual Feature Panel */}
        <aside className="xl:col-span-4 rounded-2xl border border-[#DFE2F7] dark:border-[#242E52] bg-gradient-to-b from-[#EDEFFF] via-[#F4F4FF] to-[#E6E8FF] dark:from-[#171E3E] dark:via-[#141A36] dark:to-[#111630] p-6 sm:p-7 flex flex-col justify-between">
          <div className="flex flex-col items-center text-center">
            <EducationIllustration className="w-48 h-40 mb-2" />
            <h2 className="text-xl font-bold text-[#151B3A] dark:text-[#E8ECFF]">
              {mode === 'create' ? 'Register New Student' : `Editing ${editingStudentId}`}
            </h2>
            <p className="mt-1 text-sm text-[#5A6282] dark:text-slate-400">
              {mode === 'create'
                ? 'Join our growing community of learners'
                : 'Changes preserve the original student ID automatically'}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3.5 rounded-xl bg-white/85 dark:bg-[#0F152E]/80 border border-white dark:border-[#273156] p-3.5">
              <div className="w-10 h-10 rounded-xl bg-violet-100 text-[#5546F5] dark:bg-violet-500/20 dark:text-[#988BFF] flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                  Quick Registration
                </p>
                <p className="text-xs text-[#646D8F] dark:text-slate-400">
                  Add new students with automatic ID assignment
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl bg-white/85 dark:bg-[#0F152E]/80 border border-white dark:border-[#273156] p-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#16A36A] dark:bg-emerald-500/20 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                  Secure &amp; Reliable
                </p>
                <p className="text-xs text-[#646D8F] dark:text-slate-400">
                  Inline validation prevents duplicate emails
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl bg-white/85 dark:bg-[#0F152E]/80 border border-white dark:border-[#273156] p-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300 flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#151B3A] dark:text-[#E8ECFF]">
                  Easy Management
                </p>
                <p className="text-xs text-[#646D8F] dark:text-slate-400">
                  Statistics and analytics update instantly
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset form changes?"
        message="You have unsaved entries in this form. Resetting will discard your current edits."
        confirmLabel="Reset Form"
        cancelLabel="Keep Editing"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </>
  );
}
