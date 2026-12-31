import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Braces,
  Check,
  Copy,
  FileCode2,
  KeyRound,
  Radio,
  ShieldCheck,
  Terminal,
  Webhook,
} from 'lucide-react';
import {
  APP_URL,
  CODE_SNIPPETS,
  DEFAULT_MCP_INFO,
  LINKS,
  MCP_TOOL_EXAMPLES,
  McpInfoResponse,
  McpToolSpec,
} from '../lib/coreConfig';
import { DotMatrix } from './DotMatrix';

type DevTabId = 'mcpConfig' | 'mcpRpc' | 'curlVideo' | 'pythonSdk' | 'webhook';

interface DevTabMeta {
  id: DevTabId;
  label: string;
  shortLabel: string;
  filename: string;
  badge: string;
  language: 'json' | 'bash' | 'python';
}

const DEV_TABS: DevTabMeta[] = [
  {
    id: 'mcpConfig',
    label: 'Claude / Cursor MCP Config',
    shortLabel: 'MCP Config',
    filename: 'mcp_config.json',
    badge: 'Streamable HTTP',
    language: 'json',
  },
  {
    id: 'mcpRpc',
    label: 'MCP JSON-RPC 2.0',
    shortLabel: 'JSON-RPC 2.0',
    filename: 'POST /api/mcp',
    badge: '6 Live Tools',
    language: 'json',
  },
  {
    id: 'curlVideo',
    label: 'cURL Video Audit',
    shortLabel: 'cURL Video',
    filename: 'video_audit.sh',
    badge: 'Async ~12s',
    language: 'bash',
  },
  {
    id: 'pythonSdk',
    label: 'Python Agent SDK',
    shortLabel: 'Python SDK',
    filename: 'core_agent.py',
    badge: 'REST API',
    language: 'python',
  },
  {
    id: 'webhook',
    label: 'Signed Webhook',
    shortLabel: 'Webhook',
    filename: 'watch_rule.triggered.json',
    badge: 'HMAC-SHA256',
    language: 'json',
  },
];

const PROTOCOL_METADATA = [
  { label: 'Streamable HTTP', icon: Radio },
  { label: 'JSON-RPC 2.0', icon: Braces },
  { label: 'Fernet BYOK Vault', icon: KeyRound },
  { label: 'HMAC-SHA256 Webhooks', icon: ShieldCheck },
] as const;

/**
 * Lightweight, zero-dependency syntax renderer using CORE's obsidian, emerald,
 * and warm-amber palette (strictly zero purple/violet hues).
 */
function renderHighlightedLine(
  line: string,
  language: 'json' | 'bash' | 'python',
  lineIndex: number
): React.ReactNode {
  const trimmed = line.trim();

  if (
    (language === 'bash' && trimmed.startsWith('#')) ||
    (language === 'python' && trimmed.startsWith('#')) ||
    (language === 'json' && trimmed.startsWith('//'))
  ) {
    return <span className="text-[#71717A]">{line}</span>;
  }

  if (language === 'json') {
    const tokenRegex =
      /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let tokenIdx = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          <span key={`${lineIndex}-p-${tokenIdx++}`} className="text-[#71717A]">
            {line.slice(lastIndex, match.index)}
          </span>
        );
      }

      if (match[1]) {
        const isKey = Boolean(match[2]);
        parts.push(
          <span
            key={`${lineIndex}-s-${tokenIdx++}`}
            className={isKey ? 'text-[#E4E4E7]' : 'text-[#34D399]'}
          >
            {match[1]}
          </span>
        );
        if (match[2]) {
          parts.push(
            <span key={`${lineIndex}-c-${tokenIdx++}`} className="text-[#71717A]">
              {match[2]}
            </span>
          );
        }
      } else if (match[3]) {
        parts.push(
          <span key={`${lineIndex}-b-${tokenIdx++}`} className="text-[#FBBF24]">
            {match[3]}
          </span>
        );
      } else if (match[4]) {
        parts.push(
          <span key={`${lineIndex}-n-${tokenIdx++}`} className="text-[#FBBF24]">
            {match[4]}
          </span>
        );
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < line.length) {
      parts.push(
        <span key={`${lineIndex}-e`} className="text-[#71717A]">
          {line.slice(lastIndex)}
        </span>
      );
    }

    return parts.length > 0 ? parts : line || ' ';
  }

  if (language === 'bash') {
    const tokenRegex = /("(?:\\.|[^"\\])*")|\b(curl|POST|GET)\b|(\s-[A-Za-z]+)\b|(\\)$/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let tokenIdx = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          <span key={`${lineIndex}-p-${tokenIdx++}`} className="text-[#D4D4D8]">
            {line.slice(lastIndex, match.index)}
          </span>
        );
      }

      if (match[1]) {
        parts.push(
          <span key={`${lineIndex}-s-${tokenIdx++}`} className="text-[#34D399]">
            {match[1]}
          </span>
        );
      } else if (match[2]) {
        parts.push(
          <span key={`${lineIndex}-k-${tokenIdx++}`} className="text-[#FAFAFA] font-medium">
            {match[2]}
          </span>
        );
      } else if (match[3]) {
        parts.push(
          <span key={`${lineIndex}-f-${tokenIdx++}`} className="text-[#FBBF24]">
            {match[3]}
          </span>
        );
      } else if (match[4]) {
        parts.push(
          <span key={`${lineIndex}-bs-${tokenIdx++}`} className="text-[#71717A]">
            {match[4]}
          </span>
        );
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < line.length) {
      parts.push(
        <span key={`${lineIndex}-e`} className="text-[#D4D4D8]">
          {line.slice(lastIndex)}
        </span>
      );
    }

    return parts.length > 0 ? parts : line || ' ';
  }

  // Python
  const tokenRegex =
    /(f?"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(import|from|def|return|with|as|in|True|False|None)\b|\b(str|int|bool|dict|list)\b|(\b\d+(?:\.\d+)?\b)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`${lineIndex}-p-${tokenIdx++}`} className="text-[#D4D4D8]">
          {line.slice(lastIndex, match.index)}
        </span>
      );
    }

    if (match[1]) {
      parts.push(
        <span key={`${lineIndex}-s-${tokenIdx++}`} className="text-[#34D399]">
          {match[1]}
        </span>
      );
    } else if (match[2]) {
      parts.push(
        <span key={`${lineIndex}-k-${tokenIdx++}`} className="text-[#FBBF24] font-medium">
          {match[2]}
        </span>
      );
    } else if (match[3]) {
      parts.push(
        <span key={`${lineIndex}-t-${tokenIdx++}`} className="text-[#A1A1AA]">
          {match[3]}
        </span>
      );
    } else if (match[4]) {
      parts.push(
        <span key={`${lineIndex}-n-${tokenIdx++}`} className="text-[#FBBF24]">
          {match[4]}
        </span>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(
      <span key={`${lineIndex}-e`} className="text-[#D4D4D8]">
        {line.slice(lastIndex)}
      </span>
    );
  }

  return parts.length > 0 ? parts : line || ' ';
}

const CodeBlockLines: React.FC<{
  code: string;
  language: 'json' | 'bash' | 'python';
  compact?: boolean;
}> = ({ code, language, compact = false }) => {
  const lines = useMemo(() => code.split('\n'), [code]);

  return (
    <pre
      className={`font-mono ${
        compact ? 'text-[12px] leading-[1.65]' : 'text-[12.5px] sm:text-[13px] leading-[1.7]'
      } overflow-x-auto`}
    >
      <code className="block min-w-max">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span
              aria-hidden="true"
              className="w-8 shrink-0 pr-4 text-right select-none text-[#52525B] tabular-nums text-[11px]"
            >
              {i + 1}
            </span>
            <span className="flex-1 whitespace-pre">
              {renderHighlightedLine(line, language, i)}
            </span>
          </div>
        ))}
      </code>
    </pre>
  );
};

/**
 * Normalizes MCP responses that wrap structured JSON inside `result.content[0].text`
 * so the JSON-RPC response pane renders cleanly without escaped \n walls of text.
 */
function formatDisplayResponse(response: Record<string, unknown>): {
  displayJson: string;
  unwrappedContentText: boolean;
} {
  const result = response.result as
    | { content?: Array<{ type?: string; text?: string }> }
    | undefined;
  const firstItem = Array.isArray(result?.content) ? result?.content[0] : undefined;

  if (firstItem?.type === 'text' && typeof firstItem.text === 'string') {
    try {
      const parsedText = JSON.parse(firstItem.text) as unknown;
      return {
        displayJson: JSON.stringify(
          {
            ...response,
            result: {
              content: [
                {
                  type: 'text',
                  payload: parsedText,
                },
              ],
            },
          },
          null,
          2
        ),
        unwrappedContentText: true,
      };
    } catch {
      // Fall through to raw serialization
    }
  }

  return {
    displayJson: JSON.stringify(response, null, 2),
    unwrappedContentText: false,
  };
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const DeveloperCodeStrip: React.FC<{ mcpInfo: McpInfoResponse }> = ({ mcpInfo }) => {
  const prefersReducedMotion = useReducedMotion();

  const liveTools: McpToolSpec[] = useMemo(() => {
    return mcpInfo?.tools && mcpInfo.tools.length > 0 ? mcpInfo.tools : DEFAULT_MCP_INFO.tools;
  }, [mcpInfo]);

  const [activeTab, setActiveTab] = useState<DevTabId>('mcpConfig');
  const [selectedToolName, setSelectedToolName] = useState<string>(() => {
    const preferred = liveTools.find((t) => t.name === 'core_search_memory');
    return preferred ? preferred.name : liveTools[0]?.name || 'core_search_memory';
  });
  const [copied, setCopied] = useState(false);
  const [copiedResponse, setCopiedResponse] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const copyResponseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!liveTools.some((t) => t.name === selectedToolName) && liveTools[0]) {
      setSelectedToolName(liveTools[0].name);
    }
  }, [liveTools, selectedToolName]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (copyResponseTimerRef.current !== null) window.clearTimeout(copyResponseTimerRef.current);
    };
  }, []);

  const activeTool = useMemo(
    () => liveTools.find((t) => t.name === selectedToolName) || liveTools[0],
    [liveTools, selectedToolName]
  );

  const activeTabMeta = useMemo(
    () => DEV_TABS.find((t) => t.id === activeTab) || DEV_TABS[0],
    [activeTab]
  );

  const serverName = mcpInfo?.name || DEFAULT_MCP_INFO.name;
  const serverVersion = mcpInfo?.version || DEFAULT_MCP_INFO.version;
  const protocolVersion = mcpInfo?.protocolVersion || DEFAULT_MCP_INFO.protocolVersion;
  const endpointPath = mcpInfo?.endpoint || DEFAULT_MCP_INFO.endpoint;
  const fullMcpEndpoint = `${APP_URL}${endpointPath}`;
  const authHeader = mcpInfo?.auth_header || DEFAULT_MCP_INFO.auth_header;

  const activeToolPayload = useMemo(() => {
    const toolName = activeTool?.name || 'core_search_memory';
    const example = MCP_TOOL_EXAMPLES[toolName];
    if (example) {
      return {
        requestJson: JSON.stringify(example.request, null, 2),
        rawResponseJson: JSON.stringify(example.response, null, 2),
        ...formatDisplayResponse(example.response),
      };
    }

    const fallbackRequest = {
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: toolName,
        arguments: {},
      },
    };
    const fallbackResponse = {
      jsonrpc: '2.0',
      id: 1,
      result: {
        status: 'ok',
        tool: toolName,
      },
    };

    return {
      requestJson: JSON.stringify(fallbackRequest, null, 2),
      rawResponseJson: JSON.stringify(fallbackResponse, null, 2),
      displayJson: JSON.stringify(fallbackResponse, null, 2),
      unwrappedContentText: false,
    };
  }, [activeTool]);

  const currentCopyableCode = useMemo(() => {
    switch (activeTab) {
      case 'mcpConfig':
        return CODE_SNIPPETS.mcpConfig;
      case 'mcpRpc':
        return activeToolPayload.requestJson;
      case 'curlVideo':
        return CODE_SNIPPETS.curlVideo;
      case 'pythonSdk':
        return CODE_SNIPPETS.pythonSdk;
      case 'webhook':
        return CODE_SNIPPETS.webhook;
    }
  }, [activeTab, activeToolPayload.requestJson]);

  const handleCopyPrimary = async () => {
    await copyTextToClipboard(currentCopyableCode);
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  const handleCopyResponse = async () => {
    await copyTextToClipboard(activeToolPayload.rawResponseJson);
    setCopiedResponse(true);
    if (copyResponseTimerRef.current !== null) {
      window.clearTimeout(copyResponseTimerRef.current);
    }
    copyResponseTimerRef.current = window.setTimeout(() => {
      setCopiedResponse(false);
    }, 1800);
  };

  const handleTabSwitch = (nextTab: DevTabId) => {
    setActiveTab(nextTab);
    if (copied) {
      setCopied(false);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    }
  };

  const getTabIcon = (id: DevTabId) => {
    switch (id) {
      case 'mcpConfig':
        return FileCode2;
      case 'mcpRpc':
        return Braces;
      case 'curlVideo':
        return Terminal;
      case 'pythonSdk':
        return FileCode2;
      case 'webhook':
        return Webhook;
    }
  };

  return (
    <section
      id="developers"
      className="relative py-20 sm:py-24 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">REST API · STREAMABLE HTTP MCP · WEBHOOKS</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.12] text-[var(--fg-primary)]">
              Built for autonomous agents and production video pipelines.
            </h2>
            <p className="mt-3.5 text-base text-[var(--muted-foreground)] leading-relaxed">
              Wire Claude Desktop, Cursor, or custom agent loops directly into your isolated
              KernelPool over native Streamable HTTP MCP, trigger 12-second async video audits via
              REST, and verify watch alerts with HMAC-SHA256 signatures.
            </p>
          </div>

          {/* Live MCP Server Spec Strip */}
          <div className="shrink-0 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-4 py-3 shadow-[var(--hairline-shadow)]">
            <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--muted-foreground)] mb-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              <span className="text-[var(--fg-primary)] font-medium">
                {serverName} v{serverVersion}
              </span>
              <span className="opacity-40">·</span>
              <span className="tabular-nums">{liveTools.length} tools</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[var(--muted-foreground)]">
              <span>
                <span className="text-[#10B981] font-semibold">POST</span> {endpointPath}
              </span>
              <span className="opacity-40">|</span>
              <span>JSON-RPC 2.0</span>
              <span className="opacity-40">|</span>
              <span className="tabular-nums">protocolVersion: &quot;{protocolVersion}&quot;</span>
            </div>
          </div>
        </div>

        {/* Interactive Tab Switcher */}
        <div
          role="tablist"
          aria-label="Developer integration examples"
          className="flex items-center gap-1.5 p-1.5 mb-4 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface)] overflow-x-auto"
        >
          {DEV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = getTabIcon(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`dev-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`dev-panel-${tab.id}`}
                onClick={() => handleTabSwitch(tab.id)}
                className={`relative shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-[8px] text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60 ${
                  isActive
                    ? 'text-[var(--fg-primary)]'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dev-code-tab"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-hairline)] shadow-[var(--hairline-shadow)]"
                  />
                )}
                <Icon
                  className={`relative z-10 w-3.5 h-3.5 ${
                    isActive ? 'text-[var(--primary)]' : 'opacity-70'
                  }`}
                />
                <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* High-Contrast Obsidian Code Surface (consistent in Dark & Light modes) */}
        <div
          id={`dev-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`dev-tab-${activeTab}`}
          className="rounded-[10px] border border-[var(--border-hairline)] dark:border-white/[0.09] bg-[#0E0E11] dark:bg-[#0B0B0E] text-[#E4E4E7] overflow-hidden shadow-[var(--hairline-shadow)]"
        >
          {/* Terminal Top Chrome Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/[0.08] bg-[#141418] dark:bg-[#101014]">
            <div className="flex items-center gap-2.5 min-w-0">
              <Terminal className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
              <span className="font-mono text-xs text-[#FAFAFA] truncate">
                {activeTab === 'mcpRpc' ? `POST ${fullMcpEndpoint}` : activeTabMeta.filename}
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-mono bg-[#10B981]/10 text-[#34D399] border border-[#10B981]/25 shrink-0">
                {activeTab === 'mcpRpc' ? `protocol ${protocolVersion}` : activeTabMeta.badge}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden md:inline-block font-mono text-[11px] text-[#71717A] truncate max-w-[260px]">
                {authHeader}
              </span>

              <button
                type="button"
                onClick={handleCopyPrimary}
                aria-label={
                  activeTab === 'mcpRpc'
                    ? `Copy ${activeTool?.name || 'MCP'} request JSON`
                    : `Copy ${activeTabMeta.label} snippet`
                }
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.09] text-xs font-mono text-[#FAFAFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/70"
              >
                <DotMatrix
                  state={copied ? 'success' : 'idle'}
                  size="sm"
                  label={copied ? 'Copied to clipboard' : 'Ready to copy'}
                />
                <span className={copied ? 'text-[#34D399]' : 'text-[#E4E4E7]'}>
                  {copied ? 'Copied' : activeTab === 'mcpRpc' ? 'Copy Request' : 'Copy'}
                </span>
              </button>
            </div>
          </div>

          {/* Panel Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.18 }}
            >
              {activeTab === 'mcpRpc' ? (
                <div>
                  {/* 6 Live MCP Tools Selector Bar */}
                  <div className="px-4 sm:px-5 py-4 border-b border-white/[0.08] bg-[#111115]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#94949E]">
                        Live MCP Tool Catalog ({liveTools.length})
                      </span>
                      <span className="font-mono text-[11px] text-[#71717A]">
                        method: <span className="text-[#34D399]">tools/call</span>
                      </span>
                    </div>

                    <div
                      role="radiogroup"
                      aria-label="CORE MCP tools"
                      className="flex flex-wrap gap-2"
                    >
                      {liveTools.map((tool) => {
                        const isSelected = tool.name === activeTool?.name;
                        return (
                          <button
                            key={tool.name}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setSelectedToolName(tool.name)}
                            className={`px-2.5 py-1.5 rounded-[6px] font-mono text-[12px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/70 ${
                              isSelected
                                ? 'bg-[#10B981]/15 border-[#10B981]/50 text-[#34D399]'
                                : 'bg-white/[0.03] border-white/[0.08] text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-white/[0.18]'
                            }`}
                          >
                            {tool.name}
                          </button>
                        );
                      })}
                    </div>

                    {activeTool && (
                      <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">
                        <span className="font-mono text-[#FAFAFA] mr-2">{activeTool.name}</span>
                        {activeTool.description}
                      </p>
                    )}
                  </div>

                  {/* Side-by-side Request & Response JSON */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
                    {/* Request Column */}
                    <div className="min-w-0 flex flex-col">
                      <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.02]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="px-1.5 py-0.5 rounded-[6px] bg-[#10B981]/15 text-[#34D399] font-mono text-[10px] font-semibold uppercase tracking-wide shrink-0">
                            POST
                          </span>
                          <span className="font-mono text-[11px] text-[#A1A1AA] truncate">
                            {fullMcpEndpoint}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] shrink-0">
                          Request
                        </span>
                      </div>
                      <div className="p-4 sm:p-5 overflow-x-auto max-h-[380px] overflow-y-auto">
                        <CodeBlockLines
                          code={activeToolPayload.requestJson}
                          language="json"
                          compact
                        />
                      </div>
                    </div>

                    {/* Response Column */}
                    <div className="min-w-0 flex flex-col">
                      <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.02]">
                        <div className="flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded-[6px] bg-[#10B981]/15 text-[#34D399] font-mono text-[10px] font-semibold tabular-nums">
                            200 OK
                          </span>
                          <span className="font-mono text-[11px] text-[#A1A1AA]">
                            application/json
                          </span>
                          {activeToolPayload.unwrappedContentText && (
                            <span className="hidden sm:inline-block font-mono text-[10px] text-[#71717A]">
                              · parsed content[0].text
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyResponse}
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                          aria-label="Copy JSON-RPC response"
                        >
                          {copiedResponse ? (
                            <>
                              <Check className="w-3 h-3 text-[#34D399]" />
                              <span className="text-[#34D399]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Response</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div className="p-4 sm:p-5 overflow-x-auto max-h-[380px] overflow-y-auto">
                        <CodeBlockLines
                          code={activeToolPayload.displayJson}
                          language="json"
                          compact
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 sm:p-6 overflow-x-auto">
                  <CodeBlockLines code={currentCopyableCode} language={activeTabMeta.language} />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Metadata Strip + Dual Developer CTAs */}
        <div className="mt-6 pt-6 border-t border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-2">
            {PROTOCOL_METADATA.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] text-xs font-mono text-[var(--muted-foreground)]"
              >
                <Icon className="w-3.5 h-3.5 text-[var(--primary)]" />
                <span>{label}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={LINKS.developers}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-medium bg-[var(--fg-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
            >
              <span>Open Developer Console</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={LINKS.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-medium border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--fg-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] transition-colors"
            >
              <span>Full API Reference</span>
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
