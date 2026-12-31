import React from 'react';
import { motion } from 'framer-motion';

export const HowItWorks: React.FC = () => {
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
      title: 'Update World State',
      description:
        'CORE assigns stable UUIDs, updates the relational scene graph, and tracks objects through occlusions and re-entries.',
      footnote: 'Vector-graph persistence',
    },
    {
      number: '03',
      title: 'Reason and Act',
      description:
        'Downstream controllers and AI agents query a consistent, confidence-scored world model instead of guessing from scratch.',
      footnote: 'Deterministic control signals',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 bg-white px-4 sm:px-6 border-b border-[#E4E4E7]"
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
            Pipeline Architecture
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            How It Works
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Three deterministic stages that augment any vision stack without replacing your model.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-[#F8F9FA] rounded-2xl p-7 sm:p-8 border border-[#E4E4E7] flex flex-col justify-between transition-colors duration-200 hover:border-slate-300"
            >
              <div>
                <span className="inline-block font-mono text-xs font-semibold text-[#1E8E3E] bg-white border border-[#E4E4E7] px-2.5 py-1 rounded-md mb-6">
                  Step {step.number}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>
              <p className="pt-4 border-t border-[#E4E4E7] text-xs font-mono text-slate-500">
                {step.footnote}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
