import React from 'react';
import { motion } from 'framer-motion';

export const SelfAwareReliability: React.FC = () => {
  const pillars = [
    {
      label: 'Temporal Stability',
      title: 'Persistence Heat Capacity',
      description:
        'Two objects can both report 85% persistence—one stable under partial occlusion, the other swinging wildly between 95% and 30%. Heat capacity separates sustained uncertainty from architectural instability.',
    },
    {
      label: 'Early Warning',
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
      label: 'Scene Dynamics',
      title: 'Topological Weather',
      description:
        'A scene-level metric tracking how rapidly relational structure between objects is changing, distinguishing a calm-scene cascade alert from rapid structural churn.',
    },
  ];

  return (
    <section
      id="reliability"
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
            Self-Aware Reliability
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            The system that monitors itself
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Most vision systems report what they see. CORE reports how confident it is in what it sees and when that confidence is degrading.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((item) => (
            <div
              key={item.title}
              className="bg-[#F8F9FA] border border-[#E4E4E7] rounded-2xl p-7 sm:p-8 transition-colors duration-200 hover:border-slate-300"
            >
              <p className="text-xs font-mono font-medium uppercase tracking-[0.14em] text-slate-500 mb-3">
                {item.label}
              </p>
              <h3 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
