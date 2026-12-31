import React from 'react';
import { motion } from 'framer-motion';
import { APP_LINKS, MarketplaceApp } from '../lib/coreApi';

interface CapabilitiesStripProps {
  apps?: MarketplaceApp[];
}

export const CapabilitiesStrip: React.FC<CapabilitiesStripProps> = ({ apps = [] }) => {
  const workflows = [
    {
      title: '~12-Second Video Audits & Timelines',
      description:
        'Single-pass async video tracking with temporal risk timelines, V2 BoltzMind persistence physics, and ODIN natural-language Q&A.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: 'Executive PDF, Excel & Shareable Links',
      description:
        'Export branded or unbranded PDF reports with annotated snapshots, multi-sheet Excel inventory workbooks, or 1-click public /r/:slug report links.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      title: 'Autonomous Watch Rules & Webhooks',
      description:
        'Automatically trigger HMAC-SHA256 signed alerts (X-CORE-Signature) to Slack, Zapier, Make, or n8n whenever specified objects or risks appear.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
      ),
    },
    {
      title: 'Industry Presets & Batch Inspection',
      description:
        'Purpose-built presets for Security & CCTV, Retail & Warehouse Stock, Workplace Safety & PPE, and Property Inspection (up to 30 photos per batch).',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="solutions"
      className="py-20 md:py-28 px-4 sm:px-6 bg-[#F8F9FA] border-y border-[#E4E4E7]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] mb-3">
            Production Workflows
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            From raw footage to operational action
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Built for security, warehouse, retail, safety, and inspection teams shipping audits every day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflows.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#E4E4E7] rounded-2xl p-6 transition-colors duration-200 hover:border-slate-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center text-[#0F172A] mb-5">
                {item.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-[#0F172A] mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Live Hydrated Ecosystem Apps Showcase (only rendered when apps exist) */}
        {apps.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#E4E4E7]">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Built with CORE
              </h3>
              <a
                href={APP_LINKS.apps}
                className="text-sm font-semibold text-[#1E8E3E] hover:text-[#166d2e] transition-colors duration-150"
              >
                Apps Showcase →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {apps.slice(0, 3).map((app) => (
                <a
                  key={app.id}
                  href={app.external_link || APP_LINKS.apps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-[#E4E4E7] rounded-xl p-5 transition-colors duration-200 hover:border-slate-300 block"
                >
                  <p className="font-semibold text-[#0F172A] mb-1">{app.name}</p>
                  <p className="text-xs text-slate-500 mb-2">{app.developer}</p>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {app.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};
