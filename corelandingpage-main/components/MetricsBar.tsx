import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CURATED_ARCHETYPES, LINKS, MarketplaceApp } from '../lib/coreConfig';

interface StatItem {
  index: string;
  value: string;
  label: string;
  detail: string;
}

const CORE_METRICS: StatItem[] = [
  {
    index: '01',
    value: '~12s',
    label: 'Async Video Tracking & Risk Timeline',
    detail: 'V2 OVIS · Kalman + Boltzmann',
  },
  {
    index: '02',
    value: '5',
    label: 'Vertical B2B Audit Presets',
    detail: 'CCTV · Retail · PPE · Property · General',
  },
  {
    index: '03',
    value: '6',
    label: 'Native MCP Agent Tools',
    detail: 'JSON-RPC 2.0 · POST /api/mcp',
  },
  {
    index: '04',
    value: '3',
    label: 'Encrypted BYOK VLMs',
    detail: 'Gemini · GPT-4o · Qwen-VL',
  },
];

const CELL_BORDER_CLASSES = [
  'border-b sm:border-r lg:border-b-0',
  'border-b lg:border-b-0 lg:border-r',
  'border-b sm:border-b-0 sm:border-r',
  '',
];

export const MetricsBar: React.FC<{ apps: MarketplaceApp[] }> = ({ apps }) => {
  const prefersReducedMotion = useReducedMotion();
  const isLiveMarketplace = Array.isArray(apps) && apps.length > 0;
  const ecosystemItems = isLiveMarketplace ? apps : CURATED_ARCHETYPES;

  return (
    <section
      aria-label="CORE platform metrics and ecosystem"
      className="border-y border-[var(--border-hairline)] bg-[var(--surface)]"
    >
      {/* 4-column hairline stat bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_METRICS.map((stat, idx) => (
            <motion.div
              key={stat.index}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
              className={`flex flex-col justify-between px-4 py-5 sm:px-5 sm:py-6 lg:px-6 lg:py-7 border-[var(--border-hairline)] ${CELL_BORDER_CLASSES[idx]}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)]">
                  {stat.value}
                </span>
                <span className="font-mono tabular-nums text-[10px] tracking-[0.06em] text-[var(--muted-foreground)] px-1.5 py-0.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)]">
                  {stat.index}
                </span>
              </div>
              <div className="mt-2.5">
                <p className="text-[13px] font-medium text-[var(--fg-primary)] leading-snug">
                  {stat.label}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--muted-foreground)] leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Compact "Built with CORE" ecosystem strip */}
      <div className="border-t border-[var(--border-hairline)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] font-medium text-[var(--fg-primary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                Built with CORE
              </span>
              {isLiveMarketplace ? (
                <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono tabular-nums text-[10px] font-medium text-[var(--primary)]">
                  Live Directory · {apps.length} {apps.length === 1 ? 'App' : 'Apps'}
                </span>
              ) : (
                <span className="inline-flex items-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                  Curated Builder Archetypes
                </span>
              )}
            </div>

            <a
              href={LINKS.apps}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-[11px] text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
            >
              <span>Explore Ecosystem</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
            {ecosystemItems.map((app) => {
              const href = app.external_link || LINKS.apps;
              const tags = Array.isArray(app.tags) ? app.tags.slice(0, 4) : [];

              return (
                <a
                  key={app.id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 shadow-[var(--hairline-shadow)] transition-all duration-150 hover:border-[var(--border-hover)] hover:shadow-[var(--hairline-shadow-hover)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[var(--fg-primary)] group-hover:text-[var(--primary)] transition-colors">
                        {app.name}
                      </h3>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)] transition-all duration-150 group-hover:text-[var(--primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                      {app.developer}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground)] line-clamp-2">
                      {app.description}
                    </p>
                  </div>

                  {tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border-hairline)]">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
