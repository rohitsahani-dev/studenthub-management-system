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
            <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0" />
          ) : toast.type === 'error' ? (
            <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
          ) : (
            <Info className="w-5 h-5 text-[#5546F5] shrink-0" />
          );

        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-start gap-3 rounded-xl bg-white dark:bg-[#171E3E] border border-[#E5E7F2] dark:border-[#2A3459] shadow-[0_14px_30px_-10px_rgba(11,16,40,0.22)] p-4 page-enter"
          >
            {icon}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#151B3A] dark:text-[#E8ECFF]">
                {toast.title}
              </p>
              {toast.description ? (
                <p className="mt-0.5 text-xs text-[#646D8F] dark:text-slate-400">
                  {toast.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#8E96B5] hover:text-[#151B3A] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
