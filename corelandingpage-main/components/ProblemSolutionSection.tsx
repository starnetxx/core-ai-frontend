import React from 'react';
import { motion } from 'framer-motion';

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section
      id="platform"
      className="py-20 md:py-28 bg-[#F8F9FA] px-4 sm:px-6 border-b border-[#E4E4E7]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] mb-3">
            The Platform
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            A stateful memory layer for vision models
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            CORE sits between perception and action so the world doesn’t reset every time a frame changes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* The Problem */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E4E4E7] flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-rose-600 mb-4">
                Stateless Vision
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-4">
                The Problem
              </h3>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Modern VLMs are powerful but stateless. They treat every frame as new. Objects disappear behind occlusions. Scene graphs collapse. Long-horizon tasks fail without warning.
              </p>
            </div>

            <div className="bg-[#F8F9FA] p-4 sm:p-5 rounded-xl border border-[#E4E4E7]">
              <p className="text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-[#0F172A]">Result: </span>
                robots drop tools, AR overlays drift, and surveillance systems lose continuity.
              </p>
            </div>
          </div>

          {/* CORE Solves It */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#34A853]/40 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1E8E3E] mb-4">
                Stateful World Model
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-6">
                CORE Solves It
              </h3>

              <ul className="space-y-4 mb-8">
                {[
                  {
                    title: 'Persistent Identity',
                    desc: 'Stable UUIDs across heavy occlusion, motion blur, and camera handoffs.',
                  },
                  {
                    title: 'Compositional Scene Graphs',
                    desc: 'Continuous relational tracking (cup on book, operator holding tool).',
                  },
                  {
                    title: 'Stateful Memory & Self-Aware Reliability',
                    desc: 'Live confidence scoring, heat capacity, and pre-failure cascade alerts.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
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
                    <div>
                      <p className="font-semibold text-[#0F172A] text-sm sm:text-base">
                        {item.title}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#34A853]/[0.06] p-4 sm:p-5 rounded-xl border border-[#34A853]/20">
              <p className="text-sm text-[#0F172A] font-medium leading-relaxed">
                All in a lightweight vector-graph layer that runs at edge speed.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
