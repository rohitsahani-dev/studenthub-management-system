import {
  Database,
  Download,
  Moon,
  RotateCcw,
  Save,
  Sun,
  Trash2,
  UserCog,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '../components/common/Button';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { useStudents } from '../context/StudentContext';
import { buildStudentsCsv } from '../utils/studentHelpers';

export function Settings() {
  const {
    students,
    settings,
    updateSettings,
    resetDemoData,
    clearAllStudents,
    addToast,
  } = useStudents();

  const [adminName, setAdminName] = useState(settings.adminName);
  const [adminRole, setAdminRole] = useState(settings.adminRole);
  const [adminEmail, setAdminEmail] = useState(settings.adminEmail);
  const [pageSize, setPageSize] = useState(String(settings.pageSize));
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (!adminName.trim()) {
      addToast('error', 'Name required', 'Please enter an administrator display name.');
      return;
    }
    const trimmedEmail = adminEmail.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      addToast('error', 'Invalid email', 'Please enter a valid administrator email address.');
      return;
    }
    updateSettings({
      adminName: adminName.trim(),
      adminRole: adminRole.trim() || 'Administrator',
      adminEmail: trimmedEmail,
      pageSize: Number(pageSize),
    });
    addToast('success', 'Settings saved', 'Your profile and preferences have been updated.');
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    if (students.length === 0) {
      addToast('info', 'Nothing to export', 'Add student records before exporting CSV.');
      return;
    }
    downloadFile(buildStudentsCsv(students), 'studenthub-students.csv', 'text/csv;charset=utf-8;');
    addToast('success', 'CSV exported', `Downloaded ${students.length} student records.`);
  };

  const handleExportJson = () => {
    if (students.length === 0) {
      addToast('info', 'Nothing to export', 'Add student records before exporting JSON.');
      return;
    }
    downloadFile(
      JSON.stringify(students, null, 2),
      'studenthub-students.json',
      'application/json'
    );
    addToast('success', 'JSON exported', `Downloaded ${students.length} student records.`);
  };

  return (
    <div className="space-y-6 page-enter max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#151B3A] dark:text-[#F1F5F9]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[#646D8F] dark:text-[#94A3B8]">
          Configure administrator details, appearance preferences, and local data management.
        </p>
      </div>

      {/* Administrator Profile & Table Preferences */}
      <form onSubmit={handleSaveProfile} noValidate className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 pb-4 border-b border-[#EFF1F8] dark:border-[#303947]">
          <UserCog className="w-5 h-5 text-[#5546F5] dark:text-[#60A5FA] shrink-0" />
          <div>
            <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
              Administrator Profile &amp; Preferences
            </h2>
            <p className="text-xs text-[#646D8F] dark:text-[#94A3B8]">
              Updates are reflected immediately across the sidebar and dashboard greeting.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="admin-name"
            label="Administrator Name"
            value={adminName}
            onChange={(e) => setAdminName(e.target.value)}
            requiredMark
          />
          <Input
            id="admin-role"
            label="Role Title"
            value={adminRole}
            onChange={(e) => setAdminRole(e.target.value)}
          />
          <Input
            id="admin-email"
            type="email"
            label="Email Address"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
          />
          <Select
            id="default-page-size"
            label="Students per Page"
            value={pageSize}
            onChange={(e) => setPageSize(e.target.value)}
            options={[
              { value: '5', label: '5 students per page' },
              { value: '8', label: '8 students per page' },
              { value: '10', label: '10 students per page' },
              { value: '15', label: '15 students per page' },
            ]}
          />
        </div>

        <div className="pt-2 flex justify-end">
          <Button type="submit" leftIcon={<Save className="w-4 h-4" />}>
            Save Preferences
          </Button>
        </div>
      </form>

      {/* Appearance */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <div className="pb-4 border-b border-[#EFF1F8] dark:border-[#303947]">
          <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
            Appearance
          </h2>
          <p className="text-xs text-[#646D8F] dark:text-[#94A3B8]">
            Choose between crisp light mode and low-glare dark mode.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => updateSettings({ theme: 'light' })}
            aria-pressed={settings.theme === 'light'}
            className={`p-4 rounded-xl border text-left flex items-center gap-3.5 cursor-pointer ${
              settings.theme === 'light'
                ? 'border-[#5546F5] bg-[#F3F2FF] dark:border-[#60A5FA] dark:bg-[#60A5FA]/12'
                : 'border-[#DCE0EE] dark:border-[#303947] hover:bg-[#F7F8FF] dark:hover:bg-[#252E3B]'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#151B3A] dark:text-[#F1F5F9]">Light Mode</p>
              <p className="text-xs text-[#646D8F] dark:text-[#94A3B8]">
                Bright lavender canvas with navy sidebar
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => updateSettings({ theme: 'dark' })}
            aria-pressed={settings.theme === 'dark'}
            className={`p-4 rounded-xl border text-left flex items-center gap-3.5 cursor-pointer ${
              settings.theme === 'dark'
                ? 'border-[#5546F5] bg-[#F3F2FF] dark:border-[#60A5FA] dark:bg-[#60A5FA]/12'
                : 'border-[#DCE0EE] dark:border-[#303947] hover:bg-[#F7F8FF] dark:hover:bg-[#252E3B]'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-[#988BFF] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <Moon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#151B3A] dark:text-[#F1F5F9]">Dark Mode</p>
              <p className="text-xs text-[#646D8F] dark:text-[#94A3B8]">
                Graphite &amp; midnight-blue surfaces for focus
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Data Management */}
      <section className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 pb-4 border-b border-[#EFF1F8] dark:border-[#303947]">
          <Database className="w-5 h-5 text-[#5546F5] dark:text-[#60A5FA] shrink-0" />
          <div>
            <h2 className="text-base font-bold text-[#151B3A] dark:text-[#F1F5F9]">
              Data Management
            </h2>
            <p className="text-xs text-[#646D8F] dark:text-[#94A3B8]">
              All records persist locally in your browser&rsquo;s LocalStorage. Currently storing{' '}
              <strong className="text-[#151B3A] dark:text-[#F1F5F9] tabular-nums">
                {students.length}
              </strong>{' '}
              student record{students.length === 1 ? '' : 's'}.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={handleExportCsv}
          >
            Export CSV
          </Button>
          <Button
            variant="secondary"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={handleExportJson}
          >
            Export JSON
          </Button>
          <Button
            variant="secondary"
            leftIcon={<RotateCcw className="w-4 h-4" />}
            onClick={() => setConfirmResetOpen(true)}
          >
            Reset Demo Data
          </Button>
          <Button
            variant="danger"
            leftIcon={<Trash2 className="w-4 h-4" />}
            onClick={() => setConfirmClearOpen(true)}
          >
            Clear All Students
          </Button>
        </div>

        <p className="text-xs text-[#737B9B] dark:text-[#94A3B8]">
          Note: Browser LocalStorage is intended for demonstration and educational use, not sensitive production student data.
        </p>
      </section>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset demonstration data?"
        message="This will replace the current student list with the 12 default sample student records."
        confirmLabel="Restore Demo Data"
        variant="primary"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetDemoData();
          setConfirmResetOpen(false);
        }}
      />

      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear all student records?"
        message="This will permanently remove all students from LocalStorage. You can restore the sample records later using Reset Demo Data."
        confirmLabel="Clear All"
        onCancel={() => setConfirmClearOpen(false)}
        onConfirm={() => {
          clearAllStudents();
          setConfirmClearOpen(false);
        }}
      />
    </div>
  );
}
