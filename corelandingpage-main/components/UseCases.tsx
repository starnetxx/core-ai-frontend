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
      className="bg-[#F7F7F8] py-24 md:py-32 px-4 sm:px-6 border-t border-black/[0.06]"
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
            Deployments
          </p>
          <h2 className="font-sans text-3xl sm:text-[2.5rem] leading-[1.12] font-medium tracking-[-0.03em] text-[#0B0D0F]">
            Real-world use cases
          </h2>
        </div>

        {/* Flagship Asymmetric Deployment Card */}
        <article className="rounded-[24px] bg-white p-8 sm:p-12 border border-black/[0.06] mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-medium text-[#71717A] mb-2.5">
                {featuredCase.tag}
              </p>
              <h3 className="font-sans text-2xl sm:text-[1.75rem] leading-[1.2] font-medium tracking-[-0.025em] text-[#0B0D0F]">
                {featuredCase.title}
              </h3>
            </div>
            <div className="lg:col-span-8 lg:pt-7">
              <p className="text-base sm:text-[17px] text-[#52525B] leading-[1.65]">
                {featuredCase.desc}
              </p>
            </div>
          </div>
        </article>

        {/* 2x2 Domain Deployment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {standardCases.map((item) => (
            <article
              key={item.title}
              className="rounded-[20px] bg-white p-7 sm:p-9 border border-black/[0.06] hover:border-black/[0.14] transition-colors duration-200"
            >
              <p className="text-[13px] font-medium text-[#71717A] mb-2.5">
                {item.tag}
              </p>
              <h3 className="font-sans text-xl sm:text-[1.35rem] leading-[1.25] font-medium tracking-[-0.02em] text-[#0B0D0F] mb-3">
                {item.title}
              </h3>
              <p className="text-[15px] sm:text-base text-[#52525B] leading-[1.65]">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
