import { AlertCircle, ChevronDown } from 'lucide-react';
import type { ReactNode, SelectHTMLAttributes } from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  leftIcon?: ReactNode;
  requiredMark?: boolean;
}

export function Select({
  label,
  error,
  options,
  placeholder,
  leftIcon,
  requiredMark,
  id,
  className = '',
  ...props
}: SelectProps) {
  const errorId = id && error ? `${id}-error` : undefined;
  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-[#151B3A] dark:text-[#E8ECFF]"
        >
          {label}
          {requiredMark ? <span className="text-[#EF4444] ml-0.5">*</span> : null}
        </label>
      ) : null}
      <div className="relative flex items-center">
        {leftIcon ? (
          <span className="pointer-events-none absolute left-3.5 text-[#737B9B] dark:text-slate-400 flex items-center">
            {leftIcon}
          </span>
        ) : null}
        <select
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={`w-full h-11 appearance-none rounded-xl border bg-white dark:bg-[#0F152E] text-sm text-[#151B3A] dark:text-[#E8ECFF] focus:outline-none focus:ring-2 cursor-pointer pr-10 ${
            leftIcon ? 'pl-10' : 'pl-3.5'
          } ${
            error
              ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20'
              : 'border-[#DCE0EE] dark:border-[#273156] focus:border-[#5546F5] focus:ring-[#5546F5]/20'
          } ${className}`}
          {...props}
        >
          {placeholder ? (
            <option value="" className="text-[#8E96B5]">
              {placeholder}
            </option>
          ) : null}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 w-4 h-4 text-[#737B9B] dark:text-slate-400" />
      </div>
      {error ? (
        <p id={errorId} className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626] dark:text-rose-400">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
