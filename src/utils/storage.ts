import {
  DEFAULT_SETTINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_STUDENTS,
} from '../data/initialStudents';
import type { AppSettings, NotificationItem, Student } from '../types/student';

const STUDENTS_KEY = 'studenthub_students_v1';
const SETTINGS_KEY = 'studenthub_settings_v1';
const NOTIFICATIONS_KEY = 'studenthub_notifications_v1';

function isValidStudent(item: unknown): item is Student {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.fullName === 'string' &&
    typeof candidate.email === 'string' &&
    typeof candidate.phone === 'string' &&
    typeof candidate.course === 'string' &&
    typeof candidate.status === 'string' &&
    typeof candidate.enrollmentDate === 'string'
  );
}

export function loadStudents(): Student[] {
  try {
    const raw = window.localStorage.getItem(STUDENTS_KEY);
    if (!raw) {
      saveStudents(INITIAL_STUDENTS);
      return INITIAL_STUDENTS;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return INITIAL_STUDENTS;
    }
    const valid = parsed.filter(isValidStudent).map((student) => ({
      ...student,
      dateOfBirth: typeof student.dateOfBirth === 'string' ? student.dateOfBirth : '',
      gender:
        student.gender === 'Male' || student.gender === 'Female' || student.gender === 'Other'
          ? student.gender
          : 'Other',
      address: typeof student.address === 'string' ? student.address : '',
      createdAt:
        typeof student.createdAt === 'string' && student.createdAt
          ? student.createdAt
          : `${student.enrollmentDate}T00:00:00.000Z`,
      updatedAt:
        typeof student.updatedAt === 'string' && student.updatedAt
          ? student.updatedAt
          : `${student.enrollmentDate}T00:00:00.000Z`,
      activityLog: Array.isArray(student.activityLog) ? student.activityLog : [],
    }));
    return valid;
  } catch {
    return INITIAL_STUDENTS;
  }
}

export function saveStudents(students: Student[]): void {
  try {
    window.localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  } catch {
    // Storage quota exceeded or unavailable; ignore gracefully.
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      adminName:
        typeof parsed.adminName === 'string' && parsed.adminName.trim()
          ? parsed.adminName.trim()
          : DEFAULT_SETTINGS.adminName,
      adminRole:
        typeof parsed.adminRole === 'string' && parsed.adminRole.trim()
          ? parsed.adminRole.trim()
          : DEFAULT_SETTINGS.adminRole,
      adminEmail:
        typeof parsed.adminEmail === 'string' && parsed.adminEmail.trim()
          ? parsed.adminEmail.trim()
          : DEFAULT_SETTINGS.adminEmail,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      pageSize:
        typeof parsed.pageSize === 'number' && [5, 8, 10, 15].includes(parsed.pageSize)
          ? parsed.pageSize
          : DEFAULT_SETTINGS.pageSize,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage failures.
  }
}

export function loadNotifications(): NotificationItem[] {
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_KEY);
    if (!raw) return INITIAL_NOTIFICATIONS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_NOTIFICATIONS;
    return parsed as NotificationItem[];
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
}

export function saveNotifications(items: NotificationItem[]): void {
  try {
    window.localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage failures.
  }
}
