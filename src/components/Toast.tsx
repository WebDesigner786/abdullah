import React from 'react';
import { m, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export type ToastVariant = 'success' | 'error';

interface ToastProps {
  message: string | null;
  isVisible: boolean;
  variant?: ToastVariant;
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  isVisible,
  variant = 'success',
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-x-4 bottom-24 z-[70] flex justify-center sm:inset-x-auto sm:bottom-6 sm:left-6 sm:justify-start"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {isVisible && message && (
          <m.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex max-w-sm items-center gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--text)] shadow-[0_16px_40px_-14px_rgba(20,20,20,0.35)]"
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                variant === 'error'
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-[rgba(16,185,129,0.14)] text-[var(--success)]'
              }`}
              aria-hidden="true"
            >
              {variant === 'error' ? (
                <AlertCircle className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
            </span>
            <p className="text-sm font-medium leading-snug text-[var(--text)]">
              {message}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
};
