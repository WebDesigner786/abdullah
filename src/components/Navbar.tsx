import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAVIGATION_LINKS } from '../data/portfolioData';
import { ButtonLink } from './ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const lastScrollYRef = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  // Scroll direction hide/show + 8px glass border threshold
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 8);

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const focusInsideHeader = headerRef.current?.contains(document.activeElement);

      if (prefersReducedMotion || mobileMenuOpen || focusInsideHeader || currentY <= 64) {
        setIsHidden(false);
      } else if (currentY > lastScrollYRef.current + 6) {
        setIsHidden(true);
      } else if (currentY < lastScrollYRef.current - 6) {
        setIsHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  // Scrollspy: native CSS scroll-target-group where supported + IntersectionObserver fallback
  useEffect(() => {
    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncNativeTargetCurrent = () => {
        const currentLink = navRef.current?.querySelector<HTMLAnchorElement>('a:target-current');
        const currentId = currentLink?.getAttribute('href')?.replace('#', '') ?? '';
        setActiveSection(currentId);
      };

      syncNativeTargetCurrent();
      document.addEventListener('scrollend', syncNativeTargetCurrent, { passive: true });
      window.addEventListener('hashchange', syncNativeTargetCurrent);
      return () => {
        document.removeEventListener('scrollend', syncNativeTargetCurrent);
        window.removeEventListener('hashchange', syncNativeTargetCurrent);
      };
    }

    const sectionIds = NAVIGATION_LINKS.map((link) => link.href.replace('#', ''));
    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });

        if (window.scrollY < 160) {
          setActiveSection('');
          return;
        }

        for (const id of sectionIds) {
          if (visibleMap.has(id)) {
            setActiveSection(id);
            return;
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.25, 0.5],
      },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const closeDrawer = useCallback((restoreFocus = true) => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  const openDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setMobileMenuOpen(true);
    setIsHidden(false);
    document.body.style.overflow = 'hidden';
    if (!dialog.open) {
      dialog.showModal();
    }
    requestAnimationFrame(() => closeBtnRef.current?.focus());
  }, []);

  // Sync dialog native cancel (Escape) and close events
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      closeDrawer(true);
    };

    const handleDialogClick = (event: MouseEvent) => {
      if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
        closeDrawer(true);
      }
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('click', handleDialogClick);
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('click', handleDialogClick);
      document.body.style.overflow = '';
    };
  }, [closeDrawer]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 transition-transform duration-[240ms] ease-[var(--ease-out)] ${
          isHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 pt-3 sm:px-5 lg:px-8 lg:pt-4">
          <div
            className={`mx-auto flex items-center justify-between rounded-pill px-4 py-2 transition-[background-color,border-color,box-shadow] duration-[var(--dur-fast)] ease-[var(--ease-out)] md:max-w-[760px] md:px-5 ${
              isScrolled
                ? 'glass-nav border-[var(--border-strong)] shadow-xl shadow-black/40'
                : 'border border-[var(--border)] bg-[rgba(11,15,25,0.45)] backdrop-blur-md'
            }`}
          >
            {/* Wordmark (folds Home link) */}
            <a
              href="#hero"
              aria-label="Muhammad Abdullah — Back to top"
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-pill pr-2 text-sm font-semibold tracking-tight text-[var(--text)] transition-colors hover:text-white"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] font-mono text-xs font-semibold text-[var(--text)] transition-colors group-hover:border-[var(--accent)]"
              >
                MA
              </span>
              <span className="whitespace-nowrap">M. Abdullah</span>
            </a>

            {/* Primary Navigation (4 links) */}
            <nav
              ref={navRef}
              aria-label="Primary"
              className="scrollspy-nav hidden items-center gap-1 md:flex"
            >
              {NAVIGATION_LINKS.map((link) => {
                const targetId = link.href.replace('#', '');
                const isActive = activeSection === targetId;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`scrollspy-link relative inline-flex min-h-[40px] items-center gap-2 rounded-pill px-3.5 py-2 text-sm font-medium transition-colors duration-[var(--dur-fast)] ${
                      isActive
                        ? 'target-current text-[var(--text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`scrollspy-dot h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-[opacity,transform] duration-[var(--dur-fast)] ${
                        isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                      }`}
                    />
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </nav>

            {/* Primary CTA Pill (desktop) + Mobile Drawer Trigger */}
            <div className="flex items-center gap-2">
              <ButtonLink
                href="#contact"
                variant="primary"
                size="sm"
                className="hidden md:inline-flex"
              >
                <span>Let&apos;s talk</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5"
                />
              </ButtonLink>

              <button
                ref={triggerRef}
                type="button"
                onClick={openDrawer}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] md:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Accessible Top-Layer Mobile Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-navigation-drawer"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="nav-drawer-dialog"
      >
        <div className="flex h-full w-full justify-end">
          <div
            ref={sheetRef}
            className="flex h-full w-[min(20rem,86vw)] flex-col justify-between border-l border-[var(--border-strong)] bg-[var(--bg)] p-6 shadow-2xl shadow-black/70"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                <a
                  href="#hero"
                  onClick={() => closeDrawer(false)}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-[var(--text)]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] font-mono text-xs font-semibold"
                  >
                    MA
                  </span>
                  <span>Muhammad Abdullah</span>
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => closeDrawer(true)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile primary" className="mt-6 flex flex-col gap-1.5">
                {NAVIGATION_LINKS.map((link) => {
                  const targetId = link.href.replace('#', '');
                  const isActive = activeSection === targetId;

                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => closeDrawer(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex min-h-[48px] items-center justify-between rounded-md px-4 text-base font-medium transition-colors ${
                        isActive
                          ? 'border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]'
                          : 'border border-transparent text-[var(--text-muted)] hover:bg-[var(--surface-1)] hover:text-[var(--text)]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full bg-[var(--accent)] transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-[var(--border)] pt-5">
              <ButtonLink
                href="#contact"
                variant="primary"
                size="lg"
                onClick={() => closeDrawer(false)}
                className="w-full"
              >
                <span>Let&apos;s talk</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                />
              </ButtonLink>
              <p className="type-mono mt-4 text-center text-xs text-[var(--text-muted)]">
                BSCS @ NUST SEECS · Islamabad
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
};
