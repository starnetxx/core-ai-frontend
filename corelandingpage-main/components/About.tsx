import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const specs = [
    { value: '< 4.2 ms', label: 'Graph latency' },
    { value: 'Vector-DAG', label: 'Memory state' },
    { value: 'REST · MCP · ROS 2', label: 'Integration' },
    { value: '3-Modality', label: 'Attribution' },
  ];

  return (
    <section
      id="about"
      className="bg-[#F7F7F8] py-20 md:py-24 px-4 sm:px-6 border-t border-black/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#52525B] mb-2.5">
              Technical specification
            </p>
            <h2 className="font-sans text-2xl sm:text-[1.75rem] font-medium tracking-[-0.03em] leading-[1.2] text-[#0B0D0F]">
              CORE — Cognitive Objects Representation Engine
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base text-[#52525B] leading-relaxed">
              An object memory middleware for AI, delivering persistent object identity, self-aware reliability scoring, and compositional understanding across robotics, security, and spatial computing.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 mt-10 border-t border-black/[0.08]">
          {specs.map((spec) => (
            <div key={spec.label}>
              <dd className="font-sans text-xl sm:text-2xl font-medium tracking-[-0.025em] text-[#0B0D0F] tabular-nums">
                {spec.value}
              </dd>
              <dt className="text-sm text-[#52525B] mt-1.5">
                {spec.label}
              </dt>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
};
