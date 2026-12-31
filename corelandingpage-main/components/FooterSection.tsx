import React from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { DotMatrix } from './DotMatrix';
import { LINKS } from '../lib/coreConfig';

const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Audit Studio', href: LINKS.studio },
      { label: 'Visual Memory Vault', href: LINKS.memory },
      { label: 'ODIN Chat', href: LINKS.chat },
      { label: 'Reports & Watch Rules', href: LINKS.reports },
      { label: 'Pricing', href: LINKS.pricing },
    ],
  },
  {
    heading: 'Developers',
    links: [
      { label: 'Developer Console', href: LINKS.developers },
      { label: 'API & MCP Docs', href: LINKS.docs },
      { label: 'Built with CORE', href: LINKS.apps },
      { label: 'Billing & Credits', href: LINKS.billing },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Security & CCTV', href: '#solutions' },
      { label: 'Retail & Warehouse', href: '#solutions' },
      { label: 'Safety & PPE', href: '#solutions' },
      { label: 'Property & Claims', href: '#solutions' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: LINKS.privacy },
      { label: 'Terms of Service', href: LINKS.terms },
      { label: 'Log in', href: LINKS.login },
      { label: 'Start Free', href: LINKS.signup },
    ],
  },
] as const;

export const FooterSection: React.FC = () => {
  return (
    <>
      {/* Pre-Footer Conversion Band */}
      <section className="py-20 sm:py-24 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-hairline">
            {/* Subtle Architectural Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60"
            />
            {/* Restrained Top Emerald Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-[560px] rounded-full bg-[#10B981]/10 blur-[100px]"
            />
            {/* Crisp Top Hairline Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#10B981]/45 to-transparent"
            />

            <div className="relative max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] text-[11px] font-mono uppercase tracking-[0.06em] text-[#0D9668] dark:text-[#10B981] mb-6">
                <span>12s Async Video · Native MCP · Persistent Memory</span>
              </div>

              <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[44px] tracking-[-0.035em] leading-[1.08] text-[var(--fg-primary)]">
                Give your team and AI agents persistent visual intelligence.
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[var(--muted-foreground)] max-w-xl mx-auto leading-relaxed">
                Start with 50 free monthly analyses in the Audit Studio, or wire Claude, Cursor,
                and your production stack straight into CORE over REST &amp; Streamable HTTP MCP.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={LINKS.signup}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] text-sm font-semibold bg-[var(--fg-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
                >
                  <span>Start Free</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={LINKS.docs}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] text-sm font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/80 text-[var(--fg-primary)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
                >
                  <BookOpen className="w-4 h-4 text-[var(--muted-foreground)]" />
                  <span>Read API &amp; MCP Docs</span>
                </a>
              </div>

              <p className="mt-6 text-xs font-mono text-[var(--muted-foreground)]">
                No credit card required · Isolated KernelPool per account · Fernet BYOK ready
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Structured Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand Lockup + Live Status */}
            <div className="lg:col-span-4 space-y-5">
              <a
                href="#sandbox"
                className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60 rounded-[6px]"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--fg-primary)]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 9V5.5C4 4.67157 4.67157 4 5.5 4H9M15 4H18.5C19.3284 4 20 4.67157 20 5.5V9M20 15V18.5C20 19.3284 19.3284 20 18.5 20H15M9 20H5.5C4.67157 20 4 19.3284 4 18.5V15"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <rect x="9.5" y="9.5" width="5" height="5" rx="1.2" fill="#10B981" />
                  </svg>
                </span>
                <span className="font-semibold text-base tracking-[-0.03em] text-[var(--fg-primary)]">
                  CORE
                </span>
                <span className="px-1.5 py-0.5 rounded-[6px] text-[10px] font-mono border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--muted-foreground)]">
                  V2 OVIS
                </span>
              </a>

              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed max-w-xs">
                Cognitive Objects Representation Engine. Persistent visual memory, 12-second video
                audits, executive PDFs, and native MCP tooling for teams and AI agents.
              </p>

              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)]">
                <DotMatrix
                  state="idle"
                  size="sm"
                  label="All Systems Operational · V2 OVIS"
                />
                <span className="text-xs font-mono text-[var(--fg-primary)]">
                  All Systems Operational · V2 OVIS
                </span>
              </div>
            </div>

            {/* 4 Link Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[var(--fg-primary)] mb-4">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-sm text-[var(--muted-foreground)] hover:text-[var(--fg-primary)] transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Legal / Spec Strip */}
          <div className="mt-12 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[var(--muted-foreground)]">
            <p>© {new Date().getFullYear()} CORE AI. All rights reserved.</p>
            <p>V2 OVIS · BoltzMind Persistence Physics · MCP 2024-11-05</p>
          </div>
        </div>
      </footer>
    </>
  );
};
