import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useStudents } from '../../context/StudentContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useStudents();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => {
        const icon =
          toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#16A36A] dark:text-[#2DD4BF] shrink-0" />
          ) : toast.type === 'error' ? (
            <XCircle className="w-5 h-5 text-[#EF4444] dark:text-rose-400 shrink-0" />
          ) : (
            <Info className="w-5 h-5 text-[#5546F5] dark:text-[#60A5FA] shrink-0" />
          );

        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-start gap-3 rounded-xl bg-white dark:bg-[#222A36] border border-[#E5E7F2] dark:border-[#303947] shadow-[0_14px_30px_-10px_rgba(11,16,40,0.22)] dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.55)] p-4 page-enter"
          >
            {icon}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#151B3A] dark:text-[#F1F5F9]">
                {toast.title}
              </p>
              {toast.description ? (
                <p className="mt-0.5 text-xs text-[#646D8F] dark:text-[#94A3B8]">
                  {toast.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#8E96B5] dark:text-[#94A3B8] hover:text-[#151B3A] dark:hover:text-[#F1F5F9] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
