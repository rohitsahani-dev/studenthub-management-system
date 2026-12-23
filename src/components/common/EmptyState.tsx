import type { ReactNode } from 'react';
import { Button } from './Button';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <div className="w-14 h-14 rounded-2xl bg-[#EEF0FF] dark:bg-[#5546F5]/15 text-[#5546F5] dark:text-[#8E82FF] flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-base font-bold text-[#151B3A] dark:text-[#E8ECFF]">
        {title}
      </h3>
      <p className="mt-1.5 text-sm text-[#646D8F] dark:text-slate-400 max-w-sm">
        {description}
      </p>
      {actionLabel && onAction ? (
        <div className="mt-5">
          <Button onClick={onAction}>{actionLabel}</Button>
        </div>
      ) : null}
    </div>
  );
}
