import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const specs = [
    { label: 'Graph Latency', value: '< 4.2 ms' },
    { label: 'Memory State', value: 'Vector-DAG' },
    { label: 'Integration', value: 'REST / MCP / ROS 2' },
    { label: 'Attribution', value: '3-Modality' },
  ];

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 bg-[#F8F9FA] border-y border-[#E4E4E7]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#E4E4E7] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] mb-3">
              Technical Specification
            </p>
            <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-3 tracking-tight">
              CORE — Cognitive Objects Representation Engine
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              An object memory middleware for AI, enabling persistent object identity, self-aware reliability scoring, and compositional understanding across long-horizon interactions in robotics, security, and spatial computing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full lg:w-auto flex-shrink-0">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E4E4E7] min-w-[140px]"
              >
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  {spec.label}
                </p>
                <p className="text-sm sm:text-base font-mono font-semibold text-[#0F172A] mt-1">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
