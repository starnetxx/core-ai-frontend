import React from 'react';
import { motion } from 'framer-motion';

const pillars = [
  {
    index: '01',
    title: 'Persistent Identity',
    desc: 'Stable UUIDs across heavy occlusion, motion blur, and camera handoffs.',
  },
  {
    index: '02',
    title: 'Compositional Scene Graphs',
    desc: 'Continuous relational tracking (cup on book, operator holding tool).',
  },
  {
    index: '03',
    title: 'Stateful Memory & Self-Aware Reliability',
    desc: 'Live confidence scoring, heat capacity, and pre-failure cascade alerts.',
  },
];

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section
      id="platform"
      className="bg-white py-24 md:py-36 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.15 }}
          >
            <p className="text-[13px] font-medium text-[#71717A] mb-4">
              Platform
            </p>
            <h2 className="font-sans text-3xl sm:text-[2.5rem] lg:text-[2.75rem] font-medium tracking-[-0.032em] leading-[1.08] text-[#0B0D0F] mb-5">
              A stateful memory layer for vision models
            </h2>
            <p className="text-base sm:text-[17px] text-[#52525B] leading-[1.65] max-w-md">
              CORE sits between perception and action so the world doesn’t reset every time a frame changes.
            </p>
          </motion.div>
        </div>

        {/* Editorial Contrast Right Column */}
        <div className="lg:col-span-7 space-y-10">
          {/* The problem */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.15 }}
            className="border-t border-black/[0.1] pt-7"
          >
            <h3 className="font-sans text-xl sm:text-[1.375rem] font-medium tracking-[-0.02em] text-[#0B0D0F] mb-4">
              The problem
            </h3>
            <p className="text-base sm:text-[18px] text-[#52525B] leading-[1.65]">
              Modern VLMs are powerful but stateless. They treat every frame as new. Objects disappear behind occlusions. Scene graphs collapse. Long-horizon tasks fail without warning.
            </p>
            <p className="mt-6 pt-5 border-t border-black/[0.06] text-[15px] text-[#52525B] leading-[1.65]">
              <span className="font-medium text-[#0B0D0F]">Result: </span>
              robots drop tools, AR overlays drift, and surveillance systems lose continuity.
            </p>
          </motion.div>

          {/* How CORE solves it */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-[24px] bg-[#F7F7F8] p-8 sm:p-10 border border-black/[0.06]"
          >
            <h3 className="font-sans text-xl sm:text-[1.375rem] font-medium tracking-[-0.02em] text-[#0B0D0F] mb-7">
              How CORE solves it
            </h3>

            <ul className="divide-y divide-black/[0.06]">
              {pillars.map((item) => (
                <li
                  key={item.title}
                  className="py-5 first:pt-0 last:pb-0 flex items-start gap-4"
                >
                  <span className="text-xs font-mono text-[#71717A] tabular-nums pt-1 select-none">
                    {item.index}
                  </span>
                  <div>
                    <p className="text-[16px] font-medium text-[#0B0D0F] tracking-[-0.015em]">
                      {item.title}
                    </p>
                    <p className="text-[15.5px] text-[#52525B] leading-[1.65] mt-1">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-7 pt-6 border-t border-black/[0.08] text-[15px] font-medium text-[#0B0D0F] leading-[1.6]">
              All in a lightweight vector-graph layer that runs at edge speed.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
