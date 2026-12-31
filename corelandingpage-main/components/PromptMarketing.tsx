import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const PromptMarketing: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const promptText = `You are a vision-language model analyzing your own outputs.

Identify:
1. Objects you cannot track across images
2. Relationships you cannot remember
3. Facts you recompute instead of store

Explain how persistent object memory would improve your performance.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="bg-[#F7F7F8] py-24 md:py-32 px-4 sm:px-6 border-t border-black/[0.06]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#71717A] mb-3">
              Self-diagnostic
            </p>
            <h2 className="font-sans text-3xl sm:text-[2.5rem] leading-[1.12] font-medium tracking-[-0.03em] text-[#0B0D0F] mb-4">
              Prompt Marketing
              <span className="text-lg font-normal align-top ml-0.5 text-[#71717A]">
                ™
              </span>
            </h2>
            <p className="text-base sm:text-[17px] text-[#52525B] leading-[1.65]">
              Let your own vision or VLM pipeline articulate why it needs persistent memory—run this prompt directly on your current model.
            </p>
          </div>

          {/* Right Column: Editorial Prompt Pack Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-white border border-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.02),0_10px_28px_rgba(0,0,0,0.025)] overflow-hidden">
              <div className="px-6 py-4 sm:px-7 border-b border-black/[0.06] flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-[#71717A]">
                  vlm_diagnostic_prompt.txt
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 shrink-0 ${
                    copied
                      ? 'bg-[#0B0D0F] text-white'
                      : 'bg-[#F4F4F5] text-[#52525B] hover:bg-[#E4E4E7] hover:text-[#0B0D0F]'
                  }`}
                >
                  {copied ? 'Copied' : 'Copy prompt'}
                </button>
              </div>

              <div className="px-6 py-7 sm:px-8 sm:py-8 font-mono text-[14px] sm:text-[15px] leading-[1.75] text-[#0B0D0F] space-y-5">
                <p>You are a vision-language model analyzing your own outputs.</p>
                <div className="space-y-1.5 text-[#52525B]">
                  <p className="font-medium text-[#0B0D0F]">Identify:</p>
                  <p className="pl-4">1. Objects you cannot track across images</p>
                  <p className="pl-4">2. Relationships you cannot remember</p>
                  <p className="pl-4">3. Facts you recompute instead of store</p>
                </div>
                <p className="text-[#0B0D0F]">
                  Explain how persistent object memory would improve your performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
