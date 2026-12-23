import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_SETTINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_STUDENTS,
} from '../data/initialStudents';
import type {
  AppSettings,
  NotificationItem,
  Student,
  StudentFormValues,
  ToastMessage,
} from '../types/student';
import {
  loadNotifications,
  loadSettings,
  loadStudents,
  saveNotifications,
  saveSettings,
  saveStudents,
} from '../utils/storage';
import { generateNextStudentId } from '../utils/studentHelpers';

interface StudentContextValue {
  students: Student[];
  settings: AppSettings;
  notifications: NotificationItem[];
  globalSearch: string;
  toasts: ToastMessage[];
  setGlobalSearch: (value: string) => void;
  addStudent: (values: StudentFormValues) => Student;
  updateStudent: (id: string, values: StudentFormValues) => Student | null;
  updateStudentAvatar: (id: string, avatarUrl: string) => void;
  deleteStudent: (id: string) => void;
  deleteStudentsBulk: (ids: string[]) => void;
  resetDemoData: () => void;
  clearAllStudents: () => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  toggleTheme: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addToast: (type: ToastMessage['type'], title: string, description?: string) => void;
  dismissToast: (id: string) => void;
  getStudentById: (id: string) => Student | undefined;
}

const StudentContext = createContext<StudentContextValue | null>(null);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => loadStudents());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    loadNotifications()
  );
  const [globalSearch, setGlobalSearch] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveStudents(students);
  }, [students]);

  useEffect(() => {
    saveSettings(settings);
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    saveNotifications(notifications);
  }, [notifications]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback(
    (type: ToastMessage['type'], title: string, description?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3800);
    },
    [dismissToast]
  );

  const pushNotification = useCallback(
    (title: string, description: string, studentId?: string) => {
      const entry: NotificationItem = {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title,
        description,
        timestamp: new Date().toISOString(),
        read: false,
        studentId,
      };
      setNotifications((prev) => [entry, ...prev].slice(0, 12));
    },
    []
  );

  const addStudent = useCallback(
    (values: StudentFormValues): Student => {
      const now = new Date().toISOString();
      const nextId = generateNextStudentId(students);
      const createdStudent: Student = {
        id: nextId,
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
        dateOfBirth: values.dateOfBirth,
        gender: values.gender || 'Other',
        address: values.address.trim(),
        course: values.course.trim(),
        enrollmentDate: values.enrollmentDate,
        status: values.status,
        avatarUrl: values.avatarUrl,
        createdAt: now,
        updatedAt: now,
        activityLog: [
          {
            id: `act-${Date.now()}`,
            action: 'Student registered',
            timestamp: now,
            detail: `Enrolled in ${values.course.trim()} program.`,
          },
        ],
      };

      setStudents((prev) => [createdStudent, ...prev]);

      pushNotification(
        'New student registered',
        `${createdStudent.fullName} (${createdStudent.id}) joined ${createdStudent.course}.`,
        createdStudent.id
      );
      addToast(
        'success',
        'Student registered successfully',
        `${createdStudent.fullName} has been assigned ID ${createdStudent.id}.`
      );
      return createdStudent;
    },
    [addToast, pushNotification, students]
  );

  const updateStudent = useCallback(
    (id: string, values: StudentFormValues): Student | null => {
      const existing = students.find((s) => s.id === id);
      if (!existing) return null;

      const now = new Date().toISOString();
      const statusChanged = existing.status !== values.status;
      const courseChanged = existing.course !== values.course.trim();

      let detail = 'Updated personal or contact information.';
      if (statusChanged && courseChanged) {
        detail = `Course updated to ${values.course.trim()} and status changed to ${values.status}.`;
      } else if (statusChanged) {
        detail = `Status changed from ${existing.status} to ${values.status}.`;
      } else if (courseChanged) {
        detail = `Course changed from ${existing.course} to ${values.course.trim()}.`;
      }

      const updated: Student = {
        ...existing,
        id: existing.id, // Explicitly preserve existing student ID
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
        dateOfBirth: values.dateOfBirth,
        gender: values.gender || existing.gender,
        address: values.address.trim(),
        course: values.course.trim(),
        enrollmentDate: values.enrollmentDate,
        status: values.status,
        avatarUrl: values.avatarUrl ?? existing.avatarUrl,
        updatedAt: now,
        activityLog: [
          {
            id: `act-${Date.now()}`,
            action: statusChanged ? `Status changed to ${values.status}` : 'Profile updated',
            timestamp: now,
            detail,
          },
          ...existing.activityLog,
        ].slice(0, 20),
      };

      setStudents((prev) => prev.map((s) => (s.id === id ? updated : s)));
      pushNotification(
        'Student record updated',
        `${updated.fullName} (${updated.id}) profile was saved.`,
        updated.id
      );
      addToast(
        'success',
        'Changes saved',
        `${updated.fullName}'s profile (${updated.id}) has been updated.`
      );
      return updated;
    },
    [addToast, pushNotification, students]
  );

  const updateStudentAvatar = useCallback(
    (id: string, avatarUrl: string) => {
      const now = new Date().toISOString();
      setStudents((prev) =>
        prev.map((s) =>
          s.id === id
            ? {
                ...s,
                avatarUrl,
                updatedAt: now,
                activityLog: [
                  {
                    id: `act-${Date.now()}`,
                    action: 'Profile photo updated',
                    timestamp: now,
                    detail: 'Administrator updated student avatar image.',
                  },
                  ...s.activityLog,
                ].slice(0, 20),
              }
            : s
        )
      );
      addToast('success', 'Photo updated', 'Student profile photo has been saved.');
    },
    [addToast]
  );

  const deleteStudent = useCallback(
    (id: string) => {
      const target = students.find((s) => s.id === id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
      if (target) {
        pushNotification(
          'Student record removed',
          `${target.fullName} (${target.id}) was deleted.`
        );
        addToast(
          'info',
          'Student deleted',
          `${target.fullName} (${target.id}) has been removed from records.`
        );
      }
    },
    [addToast, pushNotification, students]
  );

  const deleteStudentsBulk = useCallback(
    (ids: string[]) => {
      if (ids.length === 0) return;
      const idSet = new Set(ids);
      setStudents((prev) => prev.filter((s) => !idSet.has(s.id)));
      pushNotification(
        'Multiple records removed',
        `Deleted ${ids.length} selected student record${ids.length > 1 ? 's' : ''}.`
      );
      addToast(
        'info',
        'Records deleted',
        `${ids.length} student record${ids.length > 1 ? 's' : ''} removed.`
      );
    },
    [addToast, pushNotification]
  );

  const resetDemoData = useCallback(() => {
    setStudents(INITIAL_STUDENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    addToast(
      'success',
      'Demo data restored',
      `${INITIAL_STUDENTS.length} sample students have been reloaded.`
    );
  }, [addToast]);

  const clearAllStudents = useCallback(() => {
    setStudents([]);
    setNotifications([]);
    addToast('info', 'All records cleared', 'Your student directory is now empty.');
  }, [addToast]);

  const updateSettings = useCallback(
    (partial: Partial<AppSettings>) => {
      setSettings((prev) => ({
        ...prev,
        ...partial,
        adminName: partial.adminName !== undefined ? partial.adminName.trim() || DEFAULT_SETTINGS.adminName : prev.adminName,
      }));
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }, []);

  const getStudentById = useCallback(
    (id: string) => students.find((s) => s.id === id),
    [students]
  );

  const value = useMemo<StudentContextValue>(
    () => ({
      students,
      settings,
      notifications,
      globalSearch,
      toasts,
      setGlobalSearch,
      addStudent,
      updateStudent,
      updateStudentAvatar,
      deleteStudent,
      deleteStudentsBulk,
      resetDemoData,
      clearAllStudents,
      updateSettings,
      toggleTheme,
      markNotificationRead,
      markAllNotificationsRead,
      addToast,
      dismissToast,
      getStudentById,
    }),
    [
      students,
      settings,
      notifications,
      globalSearch,
      toasts,
      addStudent,
      updateStudent,
      updateStudentAvatar,
      deleteStudent,
      deleteStudentsBulk,
      resetDemoData,
      clearAllStudents,
      updateSettings,
      toggleTheme,
      markNotificationRead,
      markAllNotificationsRead,
      addToast,
      dismissToast,
      getStudentById,
    ]
  );

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudents(): StudentContextValue {
  const ctx = useContext(StudentContext);
  if (!ctx) {
    throw new Error('useStudents must be used inside StudentProvider');
  }
  return ctx;
}
