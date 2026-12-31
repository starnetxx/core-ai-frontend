import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Perceive',
    description:
      'Your existing VLM or detector feeds raw frame detections, crops, and prompts directly into CORE.',
    footnote: 'Zero foundation retraining',
  },
  {
    number: '02',
    title: 'Update world state',
    description:
      'CORE assigns stable UUIDs, updates the relational scene graph, and tracks objects through occlusions and re-entries.',
    footnote: 'Vector-graph persistence',
  },
  {
    number: '03',
    title: 'Reason and act',
    description:
      'Downstream controllers and AI agents query a consistent, confidence-scored world model instead of guessing from scratch.',
    footnote: 'Deterministic control signals',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="bg-[#F7F7F8] py-24 md:py-32 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="font-sans text-3xl sm:text-[2.5rem] font-medium tracking-[-0.03em] leading-[1.1] text-[#0B0D0F]">
            How it works
          </h2>
          <p className="text-base sm:text-[17px] text-[#52525B] leading-[1.6] md:max-w-md md:text-right">
            Three deterministic stages that augment any vision stack without replacing your model.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {steps.map((step) => (
            <div
              key={step.number}
              className="border-t border-black/[0.14] pt-7 flex flex-col justify-between"
            >
              <div>
                <span className="block text-xs font-mono text-[#71717A] tabular-nums mb-5">
                  {step.number}
                </span>
                <h3 className="font-sans text-[1.375rem] font-medium text-[#0B0D0F] tracking-[-0.02em] leading-[1.25] mb-3.5">
                  {step.title}
                </h3>
                <p className="text-[16px] text-[#52525B] leading-[1.65] mb-8">
                  {step.description}
                </p>
              </div>
              <p className="text-[13px] font-medium text-[#71717A]">
                {step.footnote}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
