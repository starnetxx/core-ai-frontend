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
      className="py-20 md:py-28 px-4 sm:px-6 bg-white border-b border-[#E4E4E7]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] mb-3">
            Developer API &amp; MCP
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            Built for AI agents and production pipelines
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Connect Claude Desktop, Cursor, or Antigravity over native MCP, or call the async video REST API directly.
          </p>
        </div>

        {/* 2 Simple Tabs */}
        <div
          role="tablist"
          aria-label="Developer integration options"
          className="inline-flex flex-wrap gap-2 mb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'mcp'}
            onClick={() => {
              setActiveTab('mcp');
              setCopied(false);
            }}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors duration-150 ${
              activeTab === 'mcp'
                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                : 'bg-[#F8F9FA] text-slate-700 border-[#E4E4E7] hover:border-slate-300 hover:text-[#0F172A]'
            }`}
          >
            Native MCP Server (Claude Desktop, Cursor, Antigravity)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rest'}
            onClick={() => {
              setActiveTab('rest');
              setCopied(false);
            }}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors duration-150 ${
              activeTab === 'rest'
                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                : 'bg-[#F8F9FA] text-slate-700 border-[#E4E4E7] hover:border-slate-300 hover:text-[#0F172A]'
            }`}
          >
            REST API &amp; BYOK (Gemini · OpenAI · Qwen)
          </button>
        </div>

        {/* Code Card */}
        <div className="bg-[#F8F9FA] border border-[#E4E4E7] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 bg-white border-b border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              {activeTab === 'mcp' ? (
                <>
                  Connect AI agents directly to your isolated visual memory via Streamable HTTP JSON-RPC 2.0 (
                  <code className="font-mono text-xs text-[#0F172A]">POST {APP_URL}/api/mcp</code>).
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8F9FA] hover:bg-[#F4F4F5] border border-[#E4E4E7] text-xs font-mono font-medium text-[#0F172A] transition-colors duration-150"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="p-6 overflow-x-auto">
            <pre className="font-mono text-sm leading-relaxed text-[#0F172A]">
              <code>{currentCode}</code>
            </pre>
          </div>

          {activeTab === 'mcp' && (
            <div className="px-6 py-3.5 bg-white border-t border-[#E4E4E7] text-xs text-slate-600 overflow-x-auto whitespace-nowrap">
              <span className="font-semibold text-[#0F172A] mr-2">6 live MCP tools:</span>
              <span className="font-mono">{MCP_TOOLS.join(' · ')}</span>
            </div>
          )}
        </div>

        {/* Subtle Link Row */}
        <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-semibold">
          <a
            href={APP_LINKS.docs}
            className="text-[#0F172A] hover:text-[#1E8E3E] transition-colors duration-150"
          >
            Read Full API &amp; MCP Docs →
          </a>
          <a
            href={APP_LINKS.developers}
            className="text-[#1E8E3E] hover:text-[#166d2e] transition-colors duration-150"
          >
            Get API Key →
          </a>
        </div>
      </motion.div>
    </section>
  );
};
