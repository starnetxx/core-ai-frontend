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
    <section className="py-20 md:py-28 bg-[#F8F9FA] px-4 sm:px-6 border-b border-[#E4E4E7]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] mb-3">
              Self-Diagnostic
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-4">
              Prompt Marketing<span className="text-lg align-top ml-0.5 text-slate-400">™</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              Let your own vision or VLM pipeline articulate why it needs persistent memory—run this prompt directly on your current model.
            </p>
          </div>

          {/* Right Column: Clean Light Prompt Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#E4E4E7] overflow-hidden">
              <div className="px-5 py-3.5 bg-[#F8F9FA] border-b border-[#E4E4E7] flex items-center justify-between gap-4">
                <span className="text-xs font-mono font-medium text-slate-500">
                  vlm_diagnostic_prompt.txt
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#F4F4F5] border border-[#E4E4E7] text-xs font-mono font-medium text-[#0F172A] transition-colors duration-150"
                >
                  {copied ? 'Copied' : 'Copy prompt'}
                </button>
              </div>

              <div className="p-6 sm:p-8 font-mono text-sm leading-relaxed text-[#0F172A] space-y-4">
                <p>You are a vision-language model analyzing your own outputs.</p>
                <div className="space-y-1.5 text-slate-700">
                  <p className="font-semibold text-[#0F172A]">Identify:</p>
                  <p className="pl-4">1. Objects you cannot track across images</p>
                  <p className="pl-4">2. Relationships you cannot remember</p>
                  <p className="pl-4">3. Facts you recompute instead of store</p>
                </div>
                <p className="text-[#1E8E3E] font-medium">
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
