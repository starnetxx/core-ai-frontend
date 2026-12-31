import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { FAQ_ITEMS, LINKS } from '../lib/coreConfig';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="eyebrow mb-3">FAQ</p>
            <h2 className="font-semibold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.12] text-[var(--fg-primary)]">
              Questions from operators and engineers.
            </h2>
            <p className="mt-3.5 text-sm text-[var(--muted-foreground)] leading-relaxed">
              Technical answers on 12-second async tracking, unbranded executive PDFs, native MCP
              tooling, encrypted BYOK keys, and multi-currency billing.
            </p>

            <div className="mt-6 pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
              <a
                href={LINKS.docs}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] text-xs font-medium border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--fg-primary)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
              >
                <span>Read API &amp; MCP Docs</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted-foreground)]" />
              </a>
              <a
                href={LINKS.signup}
                className="inline-flex items-center gap-1 text-xs font-mono text-[#0D9668] dark:text-[#10B981] hover:underline px-1.5 py-2"
              >
                <span>Start Free</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8">
            <div className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-card)] divide-y divide-[var(--border-hairline)] overflow-hidden shadow-hairline">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const buttonId = `faq-trigger-${idx}`;
                const panelId = `faq-panel-${idx}`;

                return (
                  <div key={item.q} className="group">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(idx)}
                        className="w-full px-5 sm:px-6 py-5 text-left flex items-start justify-between gap-4 transition-colors hover:bg-[var(--surface-elevated)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#10B981]/60"
                      >
                        <span className="flex items-baseline gap-3.5 min-w-0">
                          <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)] shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm sm:text-[15px] font-medium tracking-[-0.01em] text-[var(--fg-primary)] leading-snug">
                            {item.q}
                          </span>
                        </span>

                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 30 }
                          }
                          className={`mt-0.5 shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-[6px] border transition-colors ${
                            isOpen
                              ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#0D9668] dark:text-[#10B981]'
                              : 'border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--muted-foreground)] group-hover:text-[var(--fg-primary)]'
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-0.5 pl-[3.125rem] sm:pl-[3.375rem] text-sm text-[var(--muted-foreground)] leading-relaxed">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
