import { Bell, CheckCheck, Menu, Moon, Search, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudents } from '../../context/StudentContext';
import { formatDateTime } from '../../utils/studentHelpers';
import { Avatar } from '../common/Avatar';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const {
    students,
    settings,
    notifications,
    globalSearch,
    setGlobalSearch,
    toggleTheme,
    markNotificationRead,
    markAllNotificationsRead,
  } = useStudents();

  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const quickMatches = globalSearch.trim()
    ? students
        .filter((s) => {
          const q = globalSearch.trim().toLowerCase();
          return (
            s.fullName.toLowerCase().includes(q) ||
            s.id.toLowerCase().includes(q) ||
            s.email.toLowerCase().includes(q) ||
            s.course.toLowerCase().includes(q)
          );
        })
        .slice(0, 5)
    : [];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    navigate('/students');
  };

  return (
    <header className="sticky top-0 z-30 h-[72px] shrink-0 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 bg-[#F5F5FF]/85 dark:bg-[#101318]/85 backdrop-blur-md border-b border-[#E5E7F2]/80 dark:border-[#303947]">
      {/* Left: Mobile Trigger + Global Search */}
      <div className="flex items-center gap-3 flex-1 max-w-lg min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden w-10 h-10 rounded-xl bg-white dark:bg-[#191F29] border border-[#E5E7F2] dark:border-[#303947] inline-flex items-center justify-center text-[#151B3A] dark:text-[#F1F5F9] hover:bg-[#EEF0FA] dark:hover:bg-[#252E3B] shrink-0 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div ref={searchRef} className="relative flex-1 min-w-0">
          <form onSubmit={handleSearchSubmit}>
            <label htmlFor="global-student-search" className="sr-only">
              Search students by name, email, or course
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#737B9B] dark:text-[#94A3B8]" />
            <input
              id="global-student-search"
              type="search"
              value={globalSearch}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-white dark:bg-[#191F29] border border-[#E5E7F2] dark:border-[#303947] text-sm text-[#151B3A] dark:text-[#F1F5F9] placeholder:text-[#868EAC] dark:placeholder:text-[#94A3B8]/65 focus:outline-none focus:border-[#5546F5] dark:focus:border-[#60A5FA] focus:ring-2 focus:ring-[#5546F5]/15 dark:focus:ring-[#60A5FA]/20"
            />
          </form>

          {searchFocused && globalSearch.trim().length > 0 ? (
            <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#191F29] border border-[#E5E7F2] dark:border-[#303947] shadow-xl dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65)] overflow-hidden z-40">
              {quickMatches.length > 0 ? (
                <ul className="divide-y divide-[#F0F2FA] dark:divide-[#303947]">
                  {quickMatches.map((student) => (
                    <li key={student.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          navigate(`/students/${student.id}`);
                        }}
                        className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-[#F5F5FF] dark:hover:bg-[#252E3B] text-left cursor-pointer"
                      >
                        <Avatar name={student.fullName} src={student.avatarUrl} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#151B3A] dark:text-[#F1F5F9] truncate">
                            {student.fullName}
                          </p>
                          <p className="text-xs text-[#646D8F] dark:text-[#94A3B8] truncate">
                            <span className="font-mono">{student.id}</span> · {student.course} · {student.email}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        navigate('/students');
                      }}
                      className="w-full px-4 py-2 text-xs font-semibold text-[#5546F5] dark:text-[#60A5FA] hover:bg-[#F5F5FF] dark:hover:bg-[#252E3B] cursor-pointer text-center"
                    >
                      View all matching results in Students
                    </button>
                  </li>
                </ul>
              ) : (
                <div className="px-4 py-5 text-center text-xs text-[#646D8F] dark:text-[#94A3B8]">
                  No students match &ldquo;{globalSearch.trim()}&rdquo;
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* Right: Notifications + Theme Toggle */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
            aria-expanded={notifOpen}
            className="relative w-10 h-10 rounded-xl bg-white dark:bg-[#191F29] border border-[#E5E7F2] dark:border-[#303947] inline-flex items-center justify-center text-[#394263] dark:text-[#F1F5F9] hover:bg-[#EEF0FA] dark:hover:bg-[#252E3B] cursor-pointer"
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadCount > 0 ? (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#EF4444] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            ) : null}
          </button>

          {notifOpen ? (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#191F29] border border-[#E5E7F2] dark:border-[#303947] shadow-2xl dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.72)] overflow-hidden z-40">
              <div className="px-4 py-3 flex items-center justify-between border-b border-[#EEF0F8] dark:border-[#303947]">
                <span className="text-sm font-bold text-[#151B3A] dark:text-[#F1F5F9]">
                  Recent Activity
                </span>
                {unreadCount > 0 ? (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#5546F5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark all read
                  </button>
                ) : null}
              </div>

              {notifications.length > 0 ? (
                <ul className="max-h-80 overflow-y-auto divide-y divide-[#F1F3FA] dark:divide-[#303947]">
                  {notifications.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          markNotificationRead(item.id);
                          setNotifOpen(false);
                          if (item.studentId) {
                            navigate(`/students/${item.studentId}`);
                          }
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-[#F7F8FF] dark:hover:bg-[#252E3B] cursor-pointer ${
                          !item.read ? 'bg-[#F5F5FF]/70 dark:bg-[#60A5FA]/10' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#151B3A] dark:text-[#F1F5F9]">
                            {item.title}
                          </span>
                          {!item.read ? (
                            <span className="text-[10px] font-semibold text-[#5546F5] dark:text-[#2DD4BF]">
                              New
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-xs text-[#646D8F] dark:text-[#94A3B8]">
                          {item.description}
                        </p>
                        <p className="mt-1 text-[11px] text-[#8E96B5] dark:text-[#94A3B8]/80 tabular-nums">
                          {formatDateTime(item.timestamp)}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-8 text-center text-xs text-[#646D8F] dark:text-[#94A3B8]">
                  No recent activity notifications.
                </div>
              )}
            </div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={settings.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-10 h-10 rounded-xl bg-white dark:bg-[#191F29] border border-[#E5E7F2] dark:border-[#303947] inline-flex items-center justify-center text-[#394263] dark:text-[#60A5FA] hover:bg-[#EEF0FA] dark:hover:bg-[#252E3B] cursor-pointer"
        >
          {settings.theme === 'dark' ? (
            <Sun className="w-[18px] h-[18px]" />
          ) : (
            <Moon className="w-[18px] h-[18px]" />
          )}
        </button>
      </div>
    </header>
  );
}
