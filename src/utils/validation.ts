import type { Student, StudentFormErrors, StudentFormValues } from '../types/student';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_MIN = 7;
const PHONE_DIGITS_MAX = 15;
const PHONE_ALLOWED_CHARS = /^[+\d][\d\s\-()]{6,19}$/;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateStudentForm(
  values: StudentFormValues,
  existingStudents: Student[],
  editingStudentId?: string,
  todayIso: string = getTodayIsoDate()
): StudentFormErrors {
  const errors: StudentFormErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const email = values.email.trim().toLowerCase();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else {
    const duplicate = existingStudents.some(
      (student) =>
        student.email.trim().toLowerCase() === email &&
        student.id !== editingStudentId
    );
    if (duplicate) {
      errors.email = 'A student with this email already exists.';
    }
  }

  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (
    !PHONE_ALLOWED_CHARS.test(phone) ||
    digits.length < PHONE_DIGITS_MIN ||
    digits.length > PHONE_DIGITS_MAX
  ) {
    errors.phone = 'Enter a valid phone number (7–15 digits).';
  }

  if (!values.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else if (values.dateOfBirth > todayIso) {
    errors.dateOfBirth = 'Date of birth cannot be in the future.';
  }

  if (!values.gender) {
    errors.gender = 'Please select a gender.';
  }

  if (!values.course.trim()) {
    errors.course = 'Please select a course.';
  }

  if (!values.enrollmentDate) {
    errors.enrollmentDate = 'Enrollment date is required.';
  }

  if (!values.status) {
    errors.status = 'Please select a student status.';
  }

  const address = values.address.trim();
  if (!address) {
    errors.address = 'Residential address is required.';
  } else if (address.length < 3) {
    errors.address = 'Please provide a more complete address.';
  }

  return errors;
}

export function isFormDirty(values: StudentFormValues, baseline: StudentFormValues): boolean {
  return (
    values.fullName !== baseline.fullName ||
    values.email !== baseline.email ||
    values.phone !== baseline.phone ||
    values.dateOfBirth !== baseline.dateOfBirth ||
    values.gender !== baseline.gender ||
    values.address !== baseline.address ||
    values.course !== baseline.course ||
    values.enrollmentDate !== baseline.enrollmentDate ||
    values.status !== baseline.status ||
    values.avatarUrl !== baseline.avatarUrl
  );
}
