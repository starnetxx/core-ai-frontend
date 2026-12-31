import React from 'react';
import { motion } from 'framer-motion';
import { APP_LINKS, MarketplaceApp } from '../lib/coreApi';

interface CapabilitiesStripProps {
  apps?: MarketplaceApp[];
}

const workflows = [
  {
    title: '~12-second video audits & timelines',
    description:
      'Single-pass async video tracking with temporal risk timelines, V2 BoltzMind persistence physics, and ODIN natural-language Q&A.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: 'Executive PDF, Excel & shareable links',
    description:
      'Export branded or unbranded PDF reports with annotated snapshots, multi-sheet Excel inventory workbooks, or 1-click public /r/:slug report links.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: 'Autonomous Watch Rules & webhooks',
    description:
      'Automatically trigger HMAC-SHA256 signed alerts (X-CORE-Signature) to Slack, Zapier, Make, or n8n whenever specified objects or risks appear.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
    ),
  },
  {
    title: 'Industry presets & batch inspection',
    description:
      'Purpose-built presets for Security & CCTV, Retail & Warehouse Stock, Workplace Safety & PPE, and Property Inspection (up to 30 photos per batch).',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
          d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
        />
      </svg>
    ),
  },
];

export const CapabilitiesStrip: React.FC<CapabilitiesStripProps> = ({ apps = [] }) => {
  return (
    <section
      id="solutions"
      className="bg-[#F7F7F8] py-24 md:py-32 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="max-w-2xl mb-16">
          <p className="text-[13px] font-medium text-[#71717A] mb-4">
            Production workflows
          </p>
          <h2 className="font-sans text-3xl sm:text-[2.5rem] font-medium tracking-[-0.03em] leading-[1.1] text-[#0B0D0F] mb-4">
            From raw footage to operational action
          </h2>
          <p className="text-base sm:text-[17px] text-[#52525B] leading-[1.65]">
            Built for security, warehouse, retail, safety, and inspection teams shipping audits every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {workflows.map((item) => (
            <div
              key={item.title}
              className="border-t border-black/[0.1] pt-7"
            >
              <div className="text-[#0B0D0F]/80 mb-5">
                {item.icon}
              </div>
              <h3 className="font-sans text-xl font-medium text-[#0B0D0F] tracking-[-0.02em] leading-[1.3] mb-3">
                {item.title}
              </h3>
              <p className="text-[16px] text-[#52525B] leading-[1.65] max-w-lg">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Live Hydrated Ecosystem Apps Showcase (only rendered when apps exist) */}
        {apps.length > 0 && (
          <div className="mt-20 pt-12 border-t border-black/[0.08]">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h3 className="font-sans text-lg font-medium tracking-[-0.02em] text-[#0B0D0F]">
                Built with CORE
              </h3>
              <a
                href={APP_LINKS.apps}
                className="text-[14px] font-medium text-[#0B0D0F] hover:text-[#15803D] transition-colors duration-150"
              >
                Apps showcase →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {apps.slice(0, 3).map((app) => (
                <a
                  key={app.id}
                  href={app.external_link || APP_LINKS.apps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[18px] bg-white border border-black/[0.06] hover:border-black/[0.14] p-6 transition-colors duration-200 block"
                >
                  <p className="text-[16px] font-medium text-[#0B0D0F] tracking-[-0.015em] mb-1">
                    {app.name}
                  </p>
                  <p className="text-[13px] text-[#71717A] mb-3">
                    {app.developer}
                  </p>
                  <p className="text-[14.5px] text-[#52525B] leading-[1.6] line-clamp-2">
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
