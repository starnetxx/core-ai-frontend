import React from 'react';
import { motion } from 'framer-motion';

const pillars = [
  {
    label: 'Temporal stability',
    title: 'Persistence Heat Capacity',
    description:
      'Two objects can both report 85% persistence—one stable under partial occlusion, the other swinging wildly between 95% and 30%. Heat capacity separates sustained uncertainty from architectural instability.',
  },
  {
    label: 'Early warning',
    title: 'Cascade Risk Alerts',
    description:
      "When an object's structural importance to the scene graph rises while its persistence falls, CORE flags it before it disappears so safety-critical systems can reacquire or trigger conservative behavior.",
  },
  {
    label: 'Attribution',
    title: 'Modality Mirror',
    description:
      'Every tracking decision logs which input dominated: visual appearance, language context, or scene graph relationships—so you can audit exactly why a kernel moved.',
  },
  {
    label: 'Scene dynamics',
    title: 'Topological Weather',
    description:
      'A scene-level metric tracking how rapidly relational structure between objects is changing, distinguishing a calm-scene cascade alert from rapid structural churn.',
  },
];

export const SelfAwareReliability: React.FC = () => {
  return (
    <section
      id="reliability"
      className="bg-white py-24 md:py-36 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.15 }}
          >
            <p className="text-[13px] font-medium text-[#15803D] mb-4">
              Self-aware reliability
            </p>
            <h2 className="font-sans text-3xl sm:text-[2.5rem] font-medium tracking-[-0.032em] leading-[1.08] text-[#0B0D0F] mb-5">
              The system that monitors itself
            </h2>
            <p className="text-base sm:text-[17px] text-[#52525B] leading-[1.65]">
              Most vision systems report what they see. CORE reports how confident it is in what it sees and when that confidence is degrading.
            </p>
          </motion.div>
        </div>

        {/* 2x2 Gallery Grid */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {pillars.map((item) => (
            <div
              key={item.title}
              className="rounded-[20px] bg-[#F7F7F8] p-7 sm:p-8 border border-black/[0.05] hover:border-black/[0.12] transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-[12px] font-medium text-[#71717A] mb-5">
                  {item.label}
                </p>
                <h3 className="font-sans text-[1.25rem] font-medium text-[#0B0D0F] tracking-[-0.02em] leading-[1.25] mb-3">
                  {item.title}
                </h3>
                <p className="text-[15.5px] sm:text-[16px] text-[#52525B] leading-[1.65]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
