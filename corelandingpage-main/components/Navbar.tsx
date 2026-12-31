import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { LINKS } from '../lib/coreConfig';
import { DotMatrix } from './DotMatrix';

export interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Sandbox', href: '#sandbox' },
  { label: 'Platform', href: '#platform' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'API & MCP', href: '#developers' },
] as const;

const CoreBrandMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <rect
      x="2.25"
      y="2.25"
      width="19.5"
      height="19.5"
      rx="5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeOpacity="0.88"
    />
    <path
      d="M7.5 10V7.5H10M14 7.5H16.5V10M16.5 14V16.5H14M10 16.5H7.5V14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    />
    <rect x="10.25" y="10.25" width="3.5" height="3.5" rx="0.75" fill="#10B981" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/80 backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 82%, transparent)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + Status Pill + Desktop Links */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href="#sandbox"
            className="group inline-flex items-center gap-2 text-[var(--fg-primary)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--primary)] rounded-[6px]"
          >
            <CoreBrandMark className="transition-transform duration-200 group-hover:scale-[1.03]" />
            <span className="text-[15px] font-semibold tracking-[-0.03em]">CORE</span>
          </a>

          <span
            className="hidden sm:inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]"
            title="CORE V2 OVIS Engine Online"
          >
            <DotMatrix state="idle" size="sm" label="CORE system online" />
            <span>V2 OVIS</span>
          </span>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-0.5 pl-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-[6px] px-2.5 py-1.5 text-[13px] font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Theme Toggle + Auth + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to Daylight light theme' : 'Switch to Obsidian dark theme'
            }
            title={theme === 'dark' ? 'Switch to Daylight mode' : 'Switch to Obsidian mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg-primary)]"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href={LINKS.login}
            className="hidden sm:inline-flex h-8 items-center rounded-[8px] px-2.5 text-[13px] font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg-primary)]"
          >
            Log in
          </a>

          <a
            href={LINKS.signup}
            className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-[var(--fg-primary)] px-3.5 text-[13px] font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
          >
            <span>Start Free</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--fg-primary)] transition-colors hover:border-[var(--border-hover)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] md:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-3 sm:px-6">
              <div className="mb-2 flex items-center justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 py-1.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--muted-foreground)]">
                  <DotMatrix state="idle" size="sm" />
                  <span>CORE V2 OVIS · ONLINE</span>
                </span>
                <span className="font-mono text-[10px] text-[var(--primary)]">MCP v2.0</span>
              </div>

              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-[8px] px-3 py-2 text-[14px] font-medium text-[var(--fg-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
                </a>
              ))}

              <div className="mt-3 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
                <a
                  href={LINKS.login}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 flex-1 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] text-[13px] font-medium text-[var(--fg-primary)]"
                >
                  Log in
                </a>
                <a
                  href={LINKS.signup}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--fg-primary)] text-[13px] font-medium text-[var(--bg-canvas)]"
                >
                  <span>Start Free</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
