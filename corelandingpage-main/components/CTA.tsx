import React from 'react';
import { motion } from 'framer-motion';

interface CTAProps {
  onTryDemo: () => void;
  onContactClick?: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onTryDemo, onContactClick }) => {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="bg-[#F8F9FA] border border-[#E4E4E7] rounded-2xl px-6 py-14 sm:p-16 text-center">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] mb-3">
            Get Started
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A] mb-4 max-w-2xl mx-auto">
            Augment your model with a world.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl mx-auto">
            CORE integrates alongside your existing stack. No retraining. No foundation model replacement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onTryDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0F172A] text-white px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold hover:bg-slate-800 transition-colors duration-150"
            >
              <span>Start Free</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onContactClick}
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-[#0F172A] border border-[#E4E4E7] px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold hover:border-slate-300 hover:bg-[#F4F4F5] transition-colors duration-150"
            >
              Contact us
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
