export type StudentStatus = 'Active' | 'Graduated' | 'Inactive' | 'On Leave';

export type Gender = 'Male' | 'Female' | 'Other';

export interface ActivityEntry {
  id: string;
  action: string;
  timestamp: string;
  detail?: string;
}

export interface Student {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  address: string;
  course: string;
  enrollmentDate: string;
  status: StudentStatus;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
  activityLog: ActivityEntry[];
}

export type StudentFormValues = {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender | '';
  address: string;
  course: string;
  enrollmentDate: string;
  status: StudentStatus;
  avatarUrl?: string;
};

export type StudentFormErrors = Partial<Record<keyof StudentFormValues, string>>;

export type SortField = 'id' | 'fullName' | 'course' | 'status' | 'enrollmentDate' | 'createdAt';
export type SortDirection = 'asc' | 'desc';

export interface StudentFilterState {
  search: string;
  course: string;
  status: string;
  enrollmentDate: string;
}

export interface AppSettings {
  adminName: string;
  adminRole: string;
  adminEmail: string;
  theme: 'light' | 'dark';
  pageSize: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  studentId?: string;
}

export const COURSE_OPTIONS: string[] = [
  'BCA',
  'BSc CS',
  'BIT',
  'BBA',
  'BSc IT',
  'BIM',
  'BBS',
  'MBA',
];

export const STATUS_OPTIONS: StudentStatus[] = [
  'Active',
  'Graduated',
  'On Leave',
  'Inactive',
];

export const GENDER_OPTIONS: Gender[] = ['Male', 'Female', 'Other'];
