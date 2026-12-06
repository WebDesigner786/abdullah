import React from 'react';

type BadgeVariant = 'neutral' | 'subtle' | 'status';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  uppercase?: boolean;
  dot?: 'success' | 'accent';
  pulseDot?: boolean;
  children: React.ReactNode;
}

const variantMap: Record<BadgeVariant, string> = {
  neutral:
    'bg-[var(--surface-2)] text-[var(--text-muted)] border border-[var(--border)]',
  subtle:
    'bg-[rgba(255,255,255,0.03)] text-[var(--text-muted)] border border-[var(--border)]',
  status:
    'bg-[var(--surface-1)] text-[var(--text)] border border-[var(--border-strong)]',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  uppercase = false,
  dot,
  pulseDot = false,
  className = '',
  children,
  ...props
}) => (
  <span
    className={`inline-flex items-center gap-2 rounded-pill px-3 py-1 ${
      uppercase ? 'type-mono-upper' : 'type-mono'
    } ${variantMap[variant]} ${className}`}
    {...props}
  >
    {dot && (
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${
          dot === 'success' ? 'bg-[var(--success)]' : 'bg-[var(--accent)]'
        } ${pulseDot ? 'status-dot-pulse' : ''}`}
      />
    )}
    {children}
  </span>
);

export const Pill = Badge;
