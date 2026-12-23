import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_STUDENTS } from '../data/initialStudents';
import { validateStudentForm } from './validation';
import {
  buildStudentsCsv,
  calculateDashboardStats,
  filterStudents,
  generateNextStudentId,
  getCourseDistribution,
  getEnrollmentTrend,
  getStatusDistribution,
  sortStudents,
} from './studentHelpers';

test('generateNextStudentId increments highest numeric ID cleanly', () => {
  assert.equal(generateNextStudentId([]), 'STU001');
  assert.equal(generateNextStudentId(INITIAL_STUDENTS), 'STU013');
  assert.equal(
    generateNextStudentId([{ ...INITIAL_STUDENTS[0], id: 'STU099' }]),
    'STU100'
  );
});

test('validateStudentForm catches empty fields', () => {
  const errors = validateStudentForm(
    {
      fullName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: '',
      address: '',
      course: '',
      enrollmentDate: '',
      status: 'Active',
    },
    INITIAL_STUDENTS,
    undefined,
    '2026-12-23'
  );
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.dateOfBirth);
  assert.ok(errors.gender);
  assert.ok(errors.course);
  assert.ok(errors.enrollmentDate);
  assert.ok(errors.address);
});

test('validateStudentForm catches invalid email, duplicate email, and future DOB', () => {
  const invalidEmail = validateStudentForm(
    {
      fullName: 'Maya Shrestha',
      email: 'not-an-email',
      phone: '9801122334',
      dateOfBirth: '2029-01-01',
      gender: 'Female',
      address: 'Biratnagar, Nepal',
      course: 'BIT',
      enrollmentDate: '2026-12-23',
      status: 'Active',
    },
    INITIAL_STUDENTS,
    undefined,
    '2026-12-23'
  );
  assert.equal(invalidEmail.email, 'Please enter a valid email address.');
  assert.equal(invalidEmail.dateOfBirth, 'Date of birth cannot be in the future.');

  const duplicateEmail = validateStudentForm(
    {
      fullName: 'Duplicate User',
      email: 'AARAV.SHARMA@bic.edu.np',
      phone: '9801122334',
      dateOfBirth: '2004-06-12',
      gender: 'Male',
      address: 'Kathmandu, Nepal',
      course: 'BCA',
      enrollmentDate: '2026-12-23',
      status: 'Active',
    },
    INITIAL_STUDENTS,
    undefined,
    '2026-12-23'
  );
  assert.equal(duplicateEmail.email, 'A student with this email already exists.');
});

test('validateStudentForm permits keeping own email when editing', () => {
  const errors = validateStudentForm(
    {
      fullName: 'Aarav Sharma',
      email: 'aarav.sharma@bic.edu.np',
      phone: '9801234567',
      dateOfBirth: '2006-01-15',
      gender: 'Male',
      address: 'Biratnagar, Nepal',
      course: 'BCA',
      enrollmentDate: '2026-01-15',
      status: 'Active',
    },
    INITIAL_STUDENTS,
    'STU001',
    '2026-12-23'
  );
  assert.deepEqual(errors, {});
});

test('calculateDashboardStats computes accurate counts and course totals', () => {
  const stats = calculateDashboardStats(INITIAL_STUDENTS);
  assert.equal(stats.totalStudents, 12);
  assert.equal(stats.activeStudents, 8);
  assert.equal(stats.graduatedStudents, 3);
  assert.equal(stats.onLeaveStudents, 1);
  assert.equal(stats.totalCourses, 8);
});

test('filterStudents and sortStudents work accurately', () => {
  const filtered = filterStudents(INITIAL_STUDENTS, {
    search: 'aarav',
    course: 'ALL',
    status: 'Active',
    enrollmentDate: '',
  });
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'STU001');

  const bcaGrad = filterStudents(INITIAL_STUDENTS, {
    search: '',
    course: 'BCA',
    status: 'Graduated',
    enrollmentDate: '',
  });
  assert.equal(bcaGrad.length, 0);

  const byNameAsc = sortStudents(INITIAL_STUDENTS, 'fullName', 'asc');
  assert.equal(byNameAsc[0].fullName, 'Aarav Sharma');

  const byIdDesc = sortStudents(INITIAL_STUDENTS, 'id', 'desc');
  assert.equal(byIdDesc[0].id, 'STU012');
});

test('analytics helpers compute trend, course, status, and CSV outputs', () => {
  const trend6 = getEnrollmentTrend(INITIAL_STUDENTS, 6, new Date(2026, 11, 23));
  assert.equal(trend6.length, 6);
  assert.equal(trend6[trend6.length - 1].totalStudents, 12);

  const courses = getCourseDistribution(INITIAL_STUDENTS);
  assert.equal(courses.reduce((sum, item) => sum + item.total, 0), 12);

  const statuses = getStatusDistribution(INITIAL_STUDENTS);
  assert.equal(statuses.reduce((sum, item) => sum + item.count, 0), 12);

  const csv = buildStudentsCsv([INITIAL_STUDENTS[0]]);
  assert.ok(csv.includes('STU001,Aarav Sharma,aarav.sharma@bic.edu.np'));
});
