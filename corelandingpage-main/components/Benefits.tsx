import React from 'react';
import { motion } from 'framer-motion';

export const Benefits: React.FC = () => {
  const items = [
    'Persistent object IDs that survive heavy occlusion and sensor gaps',
    'Stable compositional scene graphs (cup on book, person holding tool)',
    'Long-horizon memory for video streams',
    'Zero retraining, drop-in middleware',
    'Real-time on edge devices (designed for robots and AR)',
    'Self-aware reliability scoring that degrades gracefully under occlusion and poor lighting',
    'Cascade risk alerts before objects disappear, not after',
    'Full modality attribution for every tracking decision—see exactly why the system chose what it chose',
    'Topological weather metrics that contextualize confidence in unstable scenes',
    'Proof buffer that accumulates hard cases for continuous improvement',
  ];

  return (
    <section
      id="benefits"
      className="py-20 md:py-28 bg-white px-4 sm:px-6 border-b border-[#E4E4E7]"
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
            Deliverables
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            What teams actually get
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Ten core primitives engineered for deterministic spatial perception.
          </p>
        </div>

        {/* Balanced 2-column grid (5 rows x 2 columns = 10 items, zero orphan cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((title, idx) => (
            <div
              key={idx}
              className="bg-[#F8F9FA] border border-[#E4E4E7] rounded-xl px-5 py-4 flex items-start gap-3.5 transition-colors duration-150 hover:border-slate-300"
            >
              <svg
                className="w-5 h-5 text-[#1E8E3E] mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.4"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <p className="text-sm sm:text-base font-medium text-[#0F172A] leading-snug">
                {title}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
