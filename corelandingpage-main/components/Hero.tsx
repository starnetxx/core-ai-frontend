import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onTryDemo: () => void;
  onPricingClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onTryDemo, onPricingClick }) => {
  const stackPartners = [
    'ROS 2',
    'PyTorch',
    'Gemini',
    'Claude',
    'GPT-5',
    'Llama-4',
    'Qwen-VL',
  ];

  return (
    <section className="relative bg-white pt-20 pb-20 md:pt-32 md:pb-24 px-5 sm:px-8 overflow-hidden">
      {/* Ultra-subtle top daylight horizon wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(16, 185, 129, 0.06), transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto text-center relative z-10"
      >
        {/* Quiet editorial eyebrow */}
        <p className="text-[13px] font-medium text-[#15803D] mb-5">
          Cognitive Object Representation Engine
        </p>

        {/* Sculptural Display Headline */}
        <h1 className="text-[2.6rem] sm:text-[3.75rem] md:text-[4.5rem] font-medium tracking-[-0.038em] leading-[1.04] text-[#0B0D0F] max-w-4xl mx-auto mb-6 text-balance">
          AI that understands, remembers the world, and knows when it’s uncertain
        </h1>

        {/* Airy Editorial Subheadline */}
        <p className="text-lg sm:text-[1.25rem] text-[#52525B] max-w-2xl mx-auto leading-[1.6] font-normal mb-10">
          CORE gives vision systems persistent object identities, relational context, and self-aware reliability scoring—monitoring its own confidence as evidence degrades.
        </p>

        {/* Full-Pill CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5">
          <button
            type="button"
            onClick={onTryDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#0B0D0F] text-white px-7 py-3.5 text-[15px] font-medium hover:bg-[#1E2329] transition-colors duration-150"
          >
            Start free
          </button>

          <a
            href="#sandbox"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#F4F4F5] hover:bg-[#E8E8EC] text-[#0B0D0F] px-7 py-3.5 text-[15px] font-medium transition-colors duration-150"
          >
            Try live photo audit
          </a>

          <button
            type="button"
            onClick={onPricingClick}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-1 text-[15px] font-medium text-[#52525B] hover:text-[#0B0D0F] px-4 py-3.5 transition-colors duration-150"
          >
            <span>Pricing</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
            >
              →
            </span>
          </button>
        </div>

        {/* Spacious Compatibility Bar */}
        <div className="mt-20 pt-8 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-7">
          <span className="text-[13px] font-normal text-[#71717A]">
            Works alongside
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#52525B]">
            {stackPartners.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
