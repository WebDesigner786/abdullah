import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold hover:bg-[var(--accent-strong)] hover:-translate-y-px border border-transparent',
  secondary:
    'bg-[var(--surface-1)] text-[var(--text)] font-medium border border-[var(--border-strong)] hover:bg-[var(--surface-2)] hover:border-[var(--text-muted)]',
  ghost:
    'bg-transparent text-[var(--text-muted)] font-medium border border-transparent hover:text-[var(--text)] hover:bg-[rgba(255,255,255,0.05)]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 py-2 text-xs gap-1.5',
  md: 'min-h-[44px] px-5 py-2.5 text-sm gap-2',
  lg: 'min-h-[48px] px-6 py-3 text-sm gap-2',
};

const baseClasses =
  'group inline-flex items-center justify-center rounded-pill transition-[background-color,border-color,color,transform] duration-[var(--dur-fast)] ease-[var(--ease-out)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 select-none';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: React.Ref<HTMLButtonElement>;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    {...props}
  />
);

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
}

export const ButtonLink: React.FC<ButtonLinkProps> = ({
  variant = 'primary',
  size = 'md',
  external = false,
  className = '',
  children,
  ...props
}) => (
  <a
    target={external ? '_blank' : props.target}
    rel={external ? 'noopener noreferrer' : props.rel}
    className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    {...props}
  >
    {children}
    {external && <span className="visually-hidden"> (opens in new tab)</span>}
  </a>
);
