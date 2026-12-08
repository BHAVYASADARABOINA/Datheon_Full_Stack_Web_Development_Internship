import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Toast() {
  const { toasts, dismissToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'error'
            ? AlertCircle
            : toast.variant === 'info'
              ? Info
              : CheckCircle2;

        const accentStyle =
          toast.variant === 'error'
            ? 'border-rose-200 bg-rose-50 text-rose-900'
            : toast.variant === 'info'
              ? 'border-slate-200 bg-white text-slate-900'
              : 'border-slate-800 bg-slate-950 text-white';

        const iconColor =
          toast.variant === 'error'
            ? 'text-rose-600'
            : toast.variant === 'info'
              ? 'text-blue-600'
              : 'text-emerald-400';

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl border shadow-lg text-sm font-medium transition-all duration-200 ${accentStyle}`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} aria-hidden="true" />
              <span className="truncate">{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="opacity-70 hover:opacity-100 p-0.5 rounded shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
