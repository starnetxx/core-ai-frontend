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
      className="bg-white py-24 md:py-32 px-4 sm:px-6 border-t border-black/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#71717A] mb-3">
            Capabilities
          </p>
          <h2 className="font-sans text-3xl sm:text-[2.5rem] leading-[1.12] font-medium tracking-[-0.03em] text-[#0B0D0F] mb-4">
            What teams actually get
          </h2>
          <p className="text-base sm:text-[17px] text-[#52525B] leading-[1.65]">
            Ten core primitives engineered for deterministic spatial perception.
          </p>
        </div>

        {/* 2-column hairline editorial specification ledger (5 rows x 2 columns, zero orphans) */}
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
          {items.map((title, idx) => {
            const isLast = idx === items.length - 1;
            const isSecondToLast = idx === items.length - 2;
            const bottomBorderClass = isLast
              ? 'border-b border-black/[0.08]'
              : isSecondToLast
                ? 'md:border-b md:border-black/[0.08]'
                : '';

            return (
              <li
                key={idx}
                className={`border-t border-black/[0.08] py-5 flex items-baseline gap-4 ${bottomBorderClass}`}
              >
                <span className="text-xs font-mono text-[#71717A] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-[15px] sm:text-base font-normal text-[#0B0D0F] leading-relaxed">
                  {title}
                </p>
              </li>
            );
          })}
        </ol>
      </motion.div>
    </section>
  );
};
