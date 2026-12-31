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
    <section className="relative bg-white bg-grid-light pt-20 pb-20 md:pt-28 md:pb-28 px-4 sm:px-6 border-b border-[#E4E4E7] overflow-hidden">
      {/* Subtle radial fade so the light grid dissolves softly */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 0%, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 75%, #ffffff 100%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="max-w-5xl mx-auto text-center relative z-10"
      >
        {/* Eyebrow */}
        <p className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] bg-[#34A853]/[0.08] border border-[#34A853]/20 px-3.5 py-1.5 rounded-full mb-7">
          Cognitive Object Representation Engine
        </p>

        {/* Display Headline */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.035em] text-[#0F172A] leading-[1.06] max-w-4xl mx-auto mb-6">
          AI that understands, remembers the world, and{' '}
          <span className="text-[#1E8E3E]">knows when it’s uncertain.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal mb-10">
          CORE gives vision systems persistent object identities, relational context, and self-aware reliability scoring. It monitors its own confidence and adapts when evidence degrades.
        </p>

        {/* Clean Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14">
          <button
            type="button"
            onClick={onTryDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1E8E3E] text-white px-7 py-3.5 rounded-xl text-base font-semibold hover:bg-[#177231] transition-colors duration-150 shadow-sm"
          >
            <span>Start Free</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>

          <a
            href="#sandbox"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-[#0F172A] border border-[#E4E4E7] px-7 py-3.5 rounded-xl text-base font-semibold hover:border-slate-300 hover:bg-[#F8F9FA] transition-colors duration-150"
          >
            Try Live Photo Audit
          </a>

          <button
            type="button"
            onClick={onPricingClick}
            className="w-full sm:w-auto inline-flex items-center justify-center text-slate-600 hover:text-[#0F172A] px-4 py-3.5 text-sm font-semibold transition-colors duration-150"
          >
            View Pricing →
          </button>
        </div>

        {/* Calm Ecosystem Compatibility Strip */}
        <div className="pt-8 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-slate-500">
            Works alongside your stack
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
            {stackPartners.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
