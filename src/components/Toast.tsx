import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export type ToastVariant = 'success' | 'error';

interface ToastProps {
  message: string | null;
  isVisible: boolean;
  variant?: ToastVariant;
  onClose?: () => void;
}

/** Bottom toast. CSS transition (see .toast in index.css); keeps the text while it fades out. */
export const Toast: React.FC<ToastProps> = ({ message, isVisible, variant = 'success' }) => {
  const [shown, setShown] = useState<{ message: string; variant: ToastVariant } | null>(null);
  const open = isVisible && !!message;

  useEffect(() => {
    if (open) setShown({ message: message!, variant });
    else if (shown) {
      const timer = window.setTimeout(() => setShown(null), 220);
      return () => window.clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, message, variant]);

  return (
    <div
      className="no-print pointer-events-none fixed inset-x-4 bottom-24 z-[70] flex justify-center sm:inset-x-auto sm:bottom-6 sm:left-6 sm:justify-start"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {shown && (
        <div
          data-open={open}
          className="toast pointer-events-auto flex max-w-sm items-center gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--text)] shadow-2xl shadow-black/50"
        >
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
              shown.variant === 'error' ? 'bg-rose-500/15 text-rose-300' : 'bg-[rgba(16,185,129,0.14)] text-[var(--success)]'
            }`}
            aria-hidden="true"
          >
            {shown.variant === 'error' ? <AlertCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
          </span>
          <p className="text-sm font-medium leading-snug text-[var(--text)]">{shown.message}</p>
        </div>
      )}
    </div>
  );
};
