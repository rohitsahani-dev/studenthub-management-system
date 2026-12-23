import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'danger-solid';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#5546F5] hover:bg-[#4637E0] text-white shadow-[0_6px_18px_-6px_rgba(85,70,245,0.55)] focus-visible:ring-[#5546F5]',
  secondary:
    'bg-white dark:bg-[#192142] text-[#151B3A] dark:text-[#E8ECFF] border border-[#E5E7F2] dark:border-[#2A3459] hover:bg-[#F5F5FF] dark:hover:bg-[#222C54] focus-visible:ring-[#5546F5]',
  danger:
    'bg-white dark:bg-[#192142] text-[#DC2626] dark:text-rose-400 border border-rose-200 dark:border-rose-500/35 hover:bg-rose-50 dark:hover:bg-rose-500/10 focus-visible:ring-rose-500',
  'danger-solid':
    'bg-[#EF4444] hover:bg-[#DC2626] text-white shadow-[0_6px_16px_-6px_rgba(239,68,68,0.5)] focus-visible:ring-rose-500',
  ghost:
    'bg-transparent text-[#646D8F] dark:text-slate-300 hover:bg-[#EEF0FA] dark:hover:bg-[#1E274A] hover:text-[#151B3A] dark:hover:text-white focus-visible:ring-[#5546F5]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs font-medium rounded-lg gap-1.5',
  md: 'h-10 px-4.5 text-sm font-medium rounded-xl gap-2',
  lg: 'h-11 px-5 text-sm font-semibold rounded-xl gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A0E21] active:scale-[0.98] ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {leftIcon ? <span className="shrink-0 flex items-center">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="shrink-0 flex items-center">{rightIcon}</span> : null}
    </button>
  );
}
