import React from 'react';
import { motion } from 'framer-motion';

interface CTAProps {
  onTryDemo: () => void;
  onContactClick?: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onTryDemo, onContactClick }) => {
  return (
    <section className="bg-white py-24 md:py-36 px-4 sm:px-6 border-t border-black/[0.06]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="font-sans text-4xl sm:text-5xl md:text-[3.5rem] font-medium tracking-[-0.035em] leading-[1.06] text-[#0B0D0F]">
          Augment your model with a world.
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl mx-auto">
          CORE integrates alongside your existing stack. No retraining. No model replacement.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onTryDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0D0F] text-white px-7 py-3.5 text-sm sm:text-[15px] font-medium hover:bg-[#1E2329] transition-colors duration-150"
          >
            <span>Start free</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={onContactClick}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#F4F4F5] text-[#0B0D0F] px-7 py-3.5 text-sm sm:text-[15px] font-medium hover:bg-[#E4E4E7] transition-colors duration-150"
          >
            Contact us
          </button>
        </div>
      </motion.div>
    </section>
  );
};
