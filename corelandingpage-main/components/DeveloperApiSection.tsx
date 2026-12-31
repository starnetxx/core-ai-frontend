import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { APP_LINKS, APP_URL } from '../lib/coreApi';

const MCP_TOOLS = [
  'core_list_presets',
  'core_search_memory',
  'core_list_objects',
  'core_chat_memory',
  'core_list_watch_rules',
  'core_create_audit_report',
] as const;

export const DeveloperApiSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mcp' | 'rest'>('mcp');
  const [copied, setCopied] = useState(false);

  const mcpSnippet = `{
  "mcpServers": {
    "core-visual-memory": {
      "url": "${APP_URL}/api/mcp",
      "headers": { "Authorization": "Bearer core_YOUR_API_KEY" }
    }
  }
}`;

  const curlSnippet = `curl -X POST "${APP_URL}/api/predict/video" \\
  -H "Authorization: Bearer core_YOUR_API_KEY" \\
  -F "file=@warehouse_bay4.mp4" \\
  -F "preset=safety_ppe" \\
  -F "async_job=true"`;

  const currentCode = activeTab === 'mcp' ? mcpSnippet : curlSnippet;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard failures
    }
  };

  return (
    <section
      id="developers"
      className="bg-white py-24 md:py-32 px-4 sm:px-6 border-t border-black/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        {/* Editorial Header Row + Segmented Pill Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#71717A] mb-3">
              Developer API &amp; MCP
            </p>
            <h2 className="font-sans text-3xl sm:text-[2.5rem] leading-[1.12] font-medium tracking-[-0.03em] text-[#0B0D0F] mb-4">
              Built for AI agents and production pipelines
            </h2>
            <p className="text-base sm:text-[17px] text-[#52525B] leading-[1.65]">
              Connect Claude Desktop, Cursor, or Antigravity over native MCP, or call the async video REST API directly.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Developer integration options"
            className="bg-[#F4F4F5] p-1 rounded-full inline-flex items-center self-start lg:self-end shrink-0 border border-black/[0.04]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mcp'}
              onClick={() => {
                setActiveTab('mcp');
                setCopied(false);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-150 ${
                activeTab === 'mcp'
                  ? 'bg-[#0B0D0F] text-white'
                  : 'text-[#52525B] hover:text-[#0B0D0F]'
              }`}
            >
              Native MCP Server
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'rest'}
              onClick={() => {
                setActiveTab('rest');
                setCopied(false);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-150 ${
                activeTab === 'rest'
                  ? 'bg-[#0B0D0F] text-white'
                  : 'text-[#52525B] hover:text-[#0B0D0F]'
              }`}
            >
              REST API &amp; BYOK
            </button>
          </div>
        </div>

        {/* Gallery-Framed Light Code Sheet */}
        <div className="rounded-[24px] bg-[#F7F7F8] p-2.5 sm:p-3 border border-black/[0.05]">
          <div className="rounded-[18px] bg-white border border-black/[0.06] overflow-hidden">
            {/* Sheet Header Bar */}
            <div className="px-6 py-4 sm:px-8 border-b border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#52525B] leading-relaxed">
                {activeTab === 'mcp' ? (
                  <>
                    Connect AI agents directly to your isolated visual memory via Streamable HTTP JSON-RPC 2.0 (
                    <code className="font-mono text-[13px] text-[#0B0D0F]">POST {APP_URL}/api/mcp</code>).
                  </>
                ) : (
                  <>
                    Run on CORE&apos;s managed keys or bring encrypted Gemini, GPT-4o, or Qwen API keys in your BYOK vault.
                  </>
                )}
              </p>

              <button
                type="button"
                onClick={() => void handleCopy()}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 shrink-0 ${
                  copied
                    ? 'bg-[#0B0D0F] text-white'
                    : 'bg-[#F4F4F5] text-[#52525B] hover:bg-[#E4E4E7] hover:text-[#0B0D0F]'
                }`}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            {/* Airy Monospace Code Area */}
            <div className="bg-[#FAFAFB] px-6 py-6 sm:px-8 sm:py-7 overflow-x-auto">
              {activeTab === 'mcp' ? (
                <pre className="font-mono text-[13.5px] sm:text-sm leading-[1.75] text-[#0B0D0F]">
                  <code>
                    <span className="text-[#71717A]">{'{'}</span>
                    {'\n  '}
                    <span className="text-[#1D4ED8]">&quot;mcpServers&quot;</span>
                    <span className="text-[#71717A]">: {'{'}</span>
                    {'\n    '}
                    <span className="text-[#1D4ED8]">&quot;core-visual-memory&quot;</span>
                    <span className="text-[#71717A]">: {'{'}</span>
                    {'\n      '}
                    <span className="text-[#1D4ED8]">&quot;url&quot;</span>
                    <span className="text-[#71717A]">: </span>
                    <span className="text-[#0F766E]">&quot;{APP_URL}/api/mcp&quot;</span>
                    <span className="text-[#71717A]">,</span>
                    {'\n      '}
                    <span className="text-[#1D4ED8]">&quot;headers&quot;</span>
                    <span className="text-[#71717A]">: {'{ '}</span>
                    <span className="text-[#1D4ED8]">&quot;Authorization&quot;</span>
                    <span className="text-[#71717A]">: </span>
                    <span className="text-[#0F766E]">&quot;Bearer core_YOUR_API_KEY&quot;</span>
                    <span className="text-[#71717A]">{' }'}</span>
                    {'\n    '}
                    <span className="text-[#71717A]">{'}'}</span>
                    {'\n  '}
                    <span className="text-[#71717A]">{'}'}</span>
                    {'\n'}
                    <span className="text-[#71717A]">{'}'}</span>
                  </code>
                </pre>
              ) : (
                <pre className="font-mono text-[13.5px] sm:text-sm leading-[1.75] text-[#0B0D0F]">
                  <code>
                    <span className="font-medium text-[#0B0D0F]">curl</span>{' '}
                    <span className="text-[#52525B]">-X</span>{' '}
                    <span className="text-[#1D4ED8]">POST</span>{' '}
                    <span className="text-[#0F766E]">&quot;{APP_URL}/api/predict/video&quot;</span>{' '}
                    <span className="text-[#71717A]">\</span>
                    {'\n  '}
                    <span className="text-[#52525B]">-H</span>{' '}
                    <span className="text-[#0F766E]">&quot;Authorization: Bearer core_YOUR_API_KEY&quot;</span>{' '}
                    <span className="text-[#71717A]">\</span>
                    {'\n  '}
                    <span className="text-[#52525B]">-F</span>{' '}
                    <span className="text-[#0F766E]">&quot;file=@warehouse_bay4.mp4&quot;</span>{' '}
                    <span className="text-[#71717A]">\</span>
                    {'\n  '}
                    <span className="text-[#52525B]">-F</span>{' '}
                    <span className="text-[#0F766E]">&quot;preset=safety_ppe&quot;</span>{' '}
                    <span className="text-[#71717A]">\</span>
                    {'\n  '}
                    <span className="text-[#52525B]">-F</span>{' '}
                    <span className="text-[#0F766E]">&quot;async_job=true&quot;</span>
                  </code>
                </pre>
              )}
            </div>

            {/* Single-line MCP Tool Registry Footer */}
            {activeTab === 'mcp' && (
              <div className="px-6 py-3.5 sm:px-8 bg-white border-t border-black/[0.06] text-xs text-[#52525B] overflow-x-auto whitespace-nowrap">
                <span className="font-medium text-[#0B0D0F] mr-2.5">6 live MCP tools:</span>
                <span className="font-mono text-[#52525B]">{MCP_TOOLS.join(' · ')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Clean Bottom Link Row */}
        <div className="mt-7 flex flex-wrap items-center gap-7 text-sm font-medium">
          <a
            href={APP_LINKS.docs}
            className="inline-flex items-center gap-1.5 text-[#0B0D0F] hover:text-[#52525B] transition-colors duration-150"
          >
            Read full API &amp; MCP docs <span aria-hidden="true">→</span>
          </a>
          <a
            href={APP_LINKS.developers}
            className="inline-flex items-center gap-1.5 text-[#52525B] hover:text-[#0B0D0F] transition-colors duration-150"
          >
            Get API key <span aria-hidden="true">→</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};
