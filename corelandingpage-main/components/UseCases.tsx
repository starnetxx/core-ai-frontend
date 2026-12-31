import React from 'react';
import { motion } from 'framer-motion';

export const UseCases: React.FC = () => {
  const featuredCase = {
    tag: 'Mission Critical',
    title: 'Safety-Critical Autonomy',
    desc: "Robots, drones, and autonomous vehicles need more than tracking—they need to know when tracking is unreliable. CORE's cascade risk and heat capacity metrics give execution controllers the evidence to make proceed, slow, or halt decisions before a failure occurs.",
  };

  const standardCases = [
    {
      tag: 'Industrial Automation',
      title: 'Robotics and Warehouses',
      desc: 'Tools, parts, and humans stay tracked across the entire shift.',
    },
    {
      tag: 'Security & Infrastructure',
      title: 'Surveillance and Smart Cities',
      desc: 'One camera now remembers everything across long-horizon footage.',
    },
    {
      tag: 'Spatial Computing',
      title: 'Augmented Reality',
      desc: 'Objects persist in the user’s view exactly as they do in reality.',
    },
    {
      tag: 'Field Autonomy',
      title: 'Agricultural Drones and Physical Assistants',
      desc: 'Context never resets in dynamic outdoor environments.',
    },
  ];

  return (
    <section
      id="use-cases"
      className="py-20 md:py-28 px-4 sm:px-6 bg-[#F8F9FA] border-b border-[#E4E4E7]"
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
            Deployments
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Real-world use cases
          </h2>
        </div>

        {/* Clean Light Featured Use Case */}
        <div className="mb-6 bg-white rounded-2xl p-8 sm:p-10 border border-[#E4E4E7] border-l-4 border-l-[#1E8E3E]">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1E8E3E] mb-2">
            {featuredCase.tag}
          </p>
          <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-3">
            {featuredCase.title}
          </h3>
          <p className="text-base text-slate-600 leading-relaxed max-w-4xl">
            {featuredCase.desc}
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {standardCases.map((item) => (
            <div
              key={item.title}
              className="bg-white p-7 sm:p-8 rounded-2xl border border-[#E4E4E7] transition-colors duration-200 hover:border-slate-300"
            >
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-slate-500 mb-2">
                {item.tag}
              </p>
              <h3 className="font-display text-xl font-bold text-[#0F172A] mb-2">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
