import {
  ArrowRight,
  BarChart3,
  GraduationCap,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useStudents } from '../../context/StudentContext';
import { Avatar } from '../common/Avatar';

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/students', label: 'Students', icon: Users, end: false },
  { to: '/register', label: 'Register Student', icon: UserPlus, end: true },
  { to: '/analytics', label: 'Analytics', icon: BarChart3, end: true },
  { to: '/settings', label: 'Settings', icon: Settings, end: true },
];

export function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const { settings } = useStudents();
  const navigate = useNavigate();

  const renderContent = (isMobile: boolean) => {
    const compact = !isMobile && collapsed;

    return (
      <div className="sidebar-navy-bg flex flex-col h-full text-slate-200 select-none">
        {/* Brand */}
        <div
          className={`flex items-center h-[72px] shrink-0 border-b border-white/[0.06] ${
            compact ? 'justify-center px-2' : 'justify-between px-5'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              navigate('/');
              onCloseMobile();
            }}
            className="flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7866FF] rounded-lg"
            aria-label="StudentHub Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7866FF] to-[#5546F5] flex items-center justify-center shadow-[0_6px_16px_-4px_rgba(85,70,245,0.6)] shrink-0">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            {!compact ? (
              <span className="text-[19px] font-bold tracking-tight text-white">
                Student<span className="text-[#8E7FFF]">Hub</span>
              </span>
            ) : null}
          </button>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : !compact ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              className="hidden lg:inline-flex w-8 h-8 rounded-lg items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          ) : null}
        </div>

        {/* Navigation Links */}
        <nav aria-label="Primary navigation" className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto">
          {compact ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              className="w-full h-10 mb-2 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          ) : null}

          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onCloseMobile}
              title={compact ? label : undefined}
              className={({ isActive }) =>
                `group flex items-center rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  compact ? 'justify-center h-11 w-11 mx-auto' : 'gap-3 px-4 h-11'
                } ${
                  isActive
                    ? 'bg-gradient-to-r from-[#5546F5] to-[#7260FF] text-white shadow-[0_8px_20px_-6px_rgba(85,70,245,0.65)]'
                    : 'text-slate-300/85 hover:text-white hover:bg-white/[0.08]'
                }`
              }
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              {!compact ? <span className="truncate">{label}</span> : null}
            </NavLink>
          ))}
        </nav>

        {/* Subtle Bottom Action Card */}
        {!compact ? (
          <div className="px-4 pb-4">
            <div className="rounded-2xl bg-[#141A3A]/90 border border-white/[0.08] p-4 text-center">
              <div className="w-9 h-9 mx-auto mb-2.5 rounded-xl bg-[#5546F5]/20 text-[#9B8EFF] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-white leading-snug">
                Empowering Education Together
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                Track student progress and enrollments with ease.
              </p>
              <button
                type="button"
                onClick={() => {
                  navigate('/analytics');
                  onCloseMobile();
                }}
                className="mt-3 w-full h-9 rounded-xl bg-[#5546F5] hover:bg-[#6A5CFF] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>View Analytics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : null}

        {/* Administrator Profile */}
        <div className="p-3 border-t border-white/[0.06] shrink-0">
          <button
            type="button"
            onClick={() => {
              navigate('/settings');
              onCloseMobile();
            }}
            className={`w-full flex items-center rounded-xl hover:bg-white/[0.07] p-2 cursor-pointer text-left ${
              compact ? 'justify-center' : 'gap-3'
            }`}
            aria-label="Open administrator settings"
          >
            <Avatar
              name={settings.adminName}
              size="md"
              className="ring-2 ring-[#7866FF]/40"
            />
            {!compact ? (
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate">
                  {settings.adminName}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {settings.adminRole}
                </p>
              </div>
            ) : null}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:block shrink-0 h-screen sticky top-0 transition-[width] duration-200 ${
          collapsed ? 'w-[78px]' : 'w-[248px]'
        }`}
      >
        {renderContent(false)}
      </aside>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#0B1028]/60 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-[264px] max-w-[82vw] h-full shadow-2xl">
            {renderContent(true)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
