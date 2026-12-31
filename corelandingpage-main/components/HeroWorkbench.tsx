import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Crosshair,
  ExternalLink,
  FileText,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Mic,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Upload,
  X,
} from 'lucide-react';
import {
  APP_URL,
  AuditScorecard,
  CODE_SNIPPETS,
  DEMO_SCENARIOS,
  DemoScenario,
  LINKS,
  MCP_TOOL_EXAMPLES,
  McpInfoResponse,
  SandboxObject,
} from '../lib/coreConfig';
import {
  MAX_SANDBOX_FILE_BYTES,
  SandboxAnalyzeResponse,
  SandboxRateLimitError,
  analyzeSandboxPhoto,
  fileToBase64DataUrl,
} from '../lib/coreApi';
import { DotMatrix, DotMatrixState } from './DotMatrix';

export interface HeroWorkbenchProps {
  mcpInfo: McpInfoResponse;
}

type HeroTrack = 'studio' | 'developer';
type InspectorTab = 'summary' | 'objects' | 'odin' | 'api';
type DevCodeTab = 'mcp-call' | 'mcp-config' | 'python' | 'curl';
type ByokProviderId = 'gemini' | 'openai' | 'qwen';
type ZoomLevel = 1 | 1.5 | 2;

interface ByokProvider {
  id: ByokProviderId;
  label: string;
  model: string;
  badge: string;
  headerHint: string;
  vaultNote: string;
}

const BYOK_PROVIDERS: ByokProvider[] = [
  {
    id: 'gemini',
    label: 'Gemini 2.5 Flash',
    model: 'gemini-2.5-flash',
    badge: 'Default',
    headerHint: 'Managed default · optional BYOK key',
    vaultNote: 'Zero-config managed Gemini 2.5 Flash active, or bind your own Gemini key in the Fernet-encrypted vault.',
  },
  {
    id: 'openai',
    label: 'OpenAI GPT-4o',
    model: 'gpt-4o',
    badge: 'BYOK',
    headerHint: 'X-CORE-Provider: openai (Vault encrypted)',
    vaultNote: 'Stored via Fernet AES-128 + HMAC-SHA256 at rest. Never exposed client-side; bills directly to your OpenAI quota.',
  },
  {
    id: 'qwen',
    label: 'Alibaba Qwen-VL-Max',
    model: 'qwen-vl-max',
    badge: 'BYOK',
    headerHint: 'X-CORE-Provider: qwen (Vault encrypted)',
    vaultNote: 'Ideal for dense OCR, multilingual signage, and high-throughput retail shelf audits via encrypted DashScope BYOK.',
  },
];

/* ── Minimal Zero-Slop Syntax Highlighter (Emerald / Zinc / Amber, zero purple) ── */
const CodeBlock: React.FC<{ code: string; language?: 'json' | 'python' | 'bash' }> = ({
  code,
  language = 'json',
}) => {
  const lines = useMemo(() => code.split('\n'), [code]);

  const highlightLine = (line: string) => {
    if (language === 'bash' || language === 'python') {
      const trimmed = line.trimStart();
      if (trimmed.startsWith('#') || trimmed.startsWith('//')) {
        return <span className="text-[#71717A]">{line}</span>;
      }
    }

    const tokenRegex =
      /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|(\b(?:true|false|null|None|True|False|def|return|import|with|as|curl|POST|GET)\b)|(\b\d+(?:\.\d+)?\b)/g;

    const parts: React.ReactNode[] = [];
    let lastIdx = 0;
    let match: RegExpExecArray | null;
    let keyIdx = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIdx) {
        parts.push(
          <span key={`t-${keyIdx++}`} className="text-[#A1A1AA]">
            {line.slice(lastIdx, match.index)}
          </span>
        );
      }

      if (match[1]) {
        // JSON key
        const raw = match[1];
        const colonIdx = raw.lastIndexOf(':');
        parts.push(
          <span key={`k-${keyIdx++}`}>
            <span className="text-[#FAFAFA]">{raw.slice(0, colonIdx)}</span>
            <span className="text-[#71717A]">{raw.slice(colonIdx)}</span>
          </span>
        );
      } else if (match[2]) {
        // String literal
        parts.push(
          <span key={`s-${keyIdx++}`} className="text-[#34D399]">
            {match[2]}
          </span>
        );
      } else if (match[3]) {
        // Keyword / boolean
        parts.push(
          <span key={`kw-${keyIdx++}`} className="text-[#F59E0B]">
            {match[3]}
          </span>
        );
      } else if (match[4]) {
        // Numeric literal
        parts.push(
          <span key={`n-${keyIdx++}`} className="text-[#E4E4E7] tabular-nums">
            {match[4]}
          </span>
        );
      }

      lastIdx = tokenRegex.lastIndex;
    }

    if (lastIdx < line.length) {
      parts.push(
        <span key={`e-${keyIdx++}`} className="text-[#A1A1AA]">
          {line.slice(lastIdx)}
        </span>
      );
    }

    return parts.length > 0 ? parts : <span className="text-[#A1A1AA]">{line}</span>;
  };

  return (
    <pre className="font-mono text-[11.5px] leading-[1.65] text-[#E4E4E7] whitespace-pre overflow-x-auto">
      <code className="block min-w-max">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="w-7 shrink-0 select-none pr-3.5 text-right text-[10px] text-[#52525B] tabular-nums">
              {i + 1}
            </span>
            <span className="flex-1">{highlightLine(line)}</span>
          </div>
        ))}
      </code>
    </pre>
  );
};

/* ── Bespoke Dark Architectural Inline SVG Backdrops (Pixel-aligned to Demo bboxes) ── */
const ArchitecturalSceneSvg: React.FC<{ scenarioId: DemoScenario['id'] }> = ({ scenarioId }) => {
  if (scenarioId === 'warehouse-ppe') {
    return (
      <svg
        viewBox="0 0 1280 720"
        className="h-full w-full block"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Warehouse Bay 4 safety and PPE architectural scene"
      >
        <defs>
          <linearGradient id="wh-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1116" />
            <stop offset="58%" stopColor="#141820" />
            <stop offset="100%" stopColor="#0B0D11" />
          </linearGradient>
          <linearGradient id="wh-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#13161C" />
            <stop offset="100%" stopColor="#090A0D" />
          </linearGradient>
          <radialGradient id="wh-bay-light" cx="50%" cy="18%" r="55%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Backdrop & Concrete Floor */}
        <rect width="1280" height="430" fill="url(#wh-wall)" />
        <rect y="430" width="1280" height="290" fill="url(#wh-floor)" />
        <rect width="1280" height="720" fill="url(#wh-bay-light)" />

        {/* Overhead High-Bay Industrial Lights */}
        {[240, 640, 1020].map((cx) => (
          <g key={cx}>
            <rect x={cx - 64} y="22" width="128" height="8" rx="2" fill="#272D38" />
            <rect x={cx - 52} y="29" width="104" height="3" fill="#CBD5E1" fillOpacity="0.45" />
          </g>
        ))}

        {/* Perspective Bay 4 Concrete Floor Grid */}
        <g stroke="#FFFFFF" strokeOpacity="0.055" strokeWidth="1">
          {[460, 505, 560, 625, 700].map((y) => (
            <line key={y} x1="0" y1={y} x2="1280" y2={y} />
          ))}
          {[-260, -60, 140, 340, 540, 740, 940, 1140, 1340].map((x) => (
            <line key={x} x1={640 + (x - 640) * 0.55} y1="430" x2={x} y2="720" />
          ))}
        </g>

        {/* Industrial Pallet Racking Uprights & Crossbeams */}
        <g stroke="#2B3240" strokeWidth="5">
          <line x1="88" y1="60" x2="88" y2="435" />
          <line x1="538" y1="60" x2="538" y2="435" />
          <line x1="895" y1="68" x2="895" y2="435" />
          <line x1="1210" y1="68" x2="1210" y2="435" />
        </g>
        <g fill="#1D222C" stroke="#323A4A" strokeWidth="1.5">
          <rect x="85" y="216" width="456" height="14" />
          <rect x="85" y="96" width="456" height="10" />
          <rect x="892" y="220" width="320" height="12" />
          <rect x="892" y="325" width="320" height="12" />
        </g>
        {/* Right-side secondary stacked cartons on far rack */}
        <g fill="#1A1F28" stroke="#2D3545" strokeWidth="1.2">
          <rect x="920" y="156" width="84" height="62" rx="2" />
          <rect x="1012" y="164" width="76" height="54" rx="2" />
          <rect x="1096" y="150" width="90" height="68" rx="2" />
          <rect x="932" y="262" width="110" height="61" rx="2" />
          <rect x="1050" y="256" width="118" height="67" rx="2" />
        </g>

        {/* Yellow/Amber Hazard Corridor Floor Striping */}
        <line x1="48" y1="594" x2="875" y2="594" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="18 12" />
        <line x1="875" y1="435" x2="875" y2="700" stroke="#F59E0B" strokeOpacity="0.38" strokeWidth="2.5" strokeDasharray="12 10" />
        <text x="68" y="618" fill="#F59E0B" fillOpacity="0.42" fontSize="13" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
          BAY 04 // FORKLIFT REVERSING CORRIDOR
        </text>

        {/* obj_pallet: bbox [0.16, 0.14, 0.38, 0.31] => x: 205..486, y: 101..223 */}
        <g>
          {/* Wooden pallet deck */}
          <rect x="216" y="204" width="258" height="12" rx="1.5" fill="#463827" stroke="#6B563B" strokeWidth="1" />
          <rect x="228" y="210" width="22" height="7" fill="#2A2117" />
          <rect x="334" y="210" width="22" height="7" fill="#2A2117" />
          <rect x="440" y="210" width="22" height="7" fill="#2A2117" />
          {/* Shrink-wrapped stacked cartons */}
          <rect x="224" y="154" width="116" height="50" rx="2" fill="#2C2721" stroke="#4D4438" strokeWidth="1.2" />
          <rect x="344" y="154" width="122" height="50" rx="2" fill="#29241F" stroke="#4D4438" strokeWidth="1.2" />
          <rect x="234" y="109" width="108" height="45" rx="2" fill="#322C25" stroke="#53493C" strokeWidth="1.2" />
          <rect x="346" y="114" width="114" height="40" rx="2" fill="#2F2923" stroke="#53493C" strokeWidth="1.2" />
          {/* Shipping labels */}
          <rect x="242" y="166" width="26" height="14" rx="1" fill="#D4D4D8" fillOpacity="0.6" />
          <rect x="358" y="166" width="26" height="14" rx="1" fill="#D4D4D8" fillOpacity="0.6" />
          <rect x="248" y="120" width="22" height="12" rx="1" fill="#D4D4D8" fillOpacity="0.5" />
          {/* Subtle shrink-wrap sheen */}
          <rect x="222" y="108" width="246" height="96" rx="2" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
        </g>

        {/* obj_forklift: bbox [0.09, 0.30, 0.43, 0.80] => x: 115..550, y: 216..576 */}
        <g>
          {/* Ground shadow */}
          <ellipse cx="332" cy="566" rx="196" ry="18" fill="#000000" fillOpacity="0.55" />
          {/* Reversing radar cone indicator toward worker */}
          <path d="M510 470 L640 420 L640 540 Z" fill="#F43F5E" fillOpacity="0.06" />

          {/* Vertical hydraulic mast (left side facing rack) */}
          <rect x="148" y="232" width="16" height="292" rx="2" fill="#272D36" stroke="#475569" strokeWidth="1.5" />
          <rect x="170" y="246" width="12" height="270" rx="1.5" fill="#1E232B" stroke="#3B4554" strokeWidth="1.2" />
          {/* Raised forks (0.4m elevation) */}
          <path d="M148 454 H122 V488 H164" fill="none" stroke="#94A3B8" strokeWidth="5" strokeLinejoin="round" />
          <rect x="122" y="482" width="66" height="8" rx="1.5" fill="#64748B" />

          {/* Overhead ROPS Guard Cage */}
          <path
            d="M210 412 L238 258 H418 L442 406"
            fill="none"
            stroke="#525B6B"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <line x1="238" y1="258" x2="418" y2="258" stroke="#64748B" strokeWidth="6" />
          {/* Amber warning strobe beacon */}
          <rect x="394" y="240" width="18" height="16" rx="3" fill="#F59E0B" />
          <circle cx="403" cy="246" r="16" fill="#F59E0B" fillOpacity="0.22" />

          {/* Cab interior / driver silhouette */}
          <circle cx="332" cy="316" r="19" fill="#334155" />
          <path d="M312 311 C316 294 348 294 352 311 Z" fill="#F59E0B" />
          <path d="M306 398 L314 340 H354 L362 398 Z" fill="#26303F" />
          <line x1="264" y1="402" x2="294" y2="352" stroke="#64748B" strokeWidth="4" />

          {/* Counterweight & Main Industrial Chassis */}
          <path
            d="M182 404 H462 C494 404 514 426 516 462 L512 522 H182 Z"
            fill="#C2780A"
            fillOpacity="0.72"
            stroke="#F59E0B"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          {/* Rear counterweight dark block & chevron stripes */}
          <path d="M432 408 H496 C512 418 518 444 514 520 H432 Z" fill="#1F242D" stroke="#3F4858" strokeWidth="1.2" />
          <g stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="3">
            <line x1="452" y1="440" x2="498" y2="440" />
            <line x1="452" y1="454" x2="498" y2="454" />
            <line x1="452" y1="468" x2="498" y2="468" />
          </g>
          {/* Tail reverse lamp */}
          <rect x="506" y="424" width="10" height="16" rx="2" fill="#F43F5E" />

          {/* Front & Rear Heavy Rubber Tires */}
          <circle cx="240" cy="524" r="42" fill="#111318" stroke="#3F4756" strokeWidth="6" />
          <circle cx="240" cy="524" r="17" fill="#2A313E" stroke="#525D70" strokeWidth="2" />
          <circle cx="446" cy="532" r="34" fill="#111318" stroke="#3F4756" strokeWidth="5.5" />
          <circle cx="446" cy="532" r="14" fill="#2A313E" stroke="#525D70" strokeWidth="2" />
        </g>

        {/* obj_worker_noppe: bbox [0.51, 0.33, 0.66, 0.82] => x: 653..845, y: 238..590 */}
        <g>
          <ellipse cx="748" cy="578" rx="48" ry="11" fill="#000000" fillOpacity="0.55" />
          {/* Legs / work boots */}
          <path d="M726 440 L718 566 H738 L746 462 L756 566 H776 L768 440 Z" fill="#1E2530" stroke="#334155" strokeWidth="1.2" />
          <rect x="712" y="562" width="28" height="12" rx="3" fill="#0F1319" />
          <rect x="754" y="562" width="28" height="12" rx="3" fill="#0F1319" />
          {/* Torso with Hi-Vis Reflective Vest */}
          <path d="M708 328 H788 L796 442 H700 Z" fill="#223426" stroke="#3F6248" strokeWidth="1.5" />
          <rect x="714" y="348" width="68" height="78" rx="4" fill="#A3E635" fillOpacity="0.34" stroke="#BEF264" strokeOpacity="0.55" strokeWidth="1.2" />
          {/* Reflective silver vest bands */}
          <rect x="714" y="388" width="68" height="7" fill="#E4E4E7" fillOpacity="0.65" />
          <rect x="714" y="408" width="68" height="7" fill="#E4E4E7" fillOpacity="0.65" />
          {/* Arms + Clipboard */}
          <path d="M708 336 L682 396 L706 410" fill="none" stroke="#2D3748" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M788 336 L806 404 L786 420" fill="none" stroke="#2D3748" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="676" y="392" width="32" height="22" rx="2" fill="#475569" stroke="#94A3B8" strokeWidth="1" />
          {/* Bare Head — CLEARLY NO HARD HAT */}
          <circle cx="748" cy="284" r="24" fill="#475569" stroke="#94A3B8" strokeWidth="1.4" />
          <path d="M726 278 C728 258 768 258 770 278 C762 268 734 268 726 278 Z" fill="#1E293B" />
        </g>

        {/* Safety Cones along eastern pedestrian boundary */}
        {[892, 922].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${542 + i * 24})`}>
            <polygon points="-16,28 16,28 6,-16 -6,-16" fill="#EA580C" fillOpacity="0.78" />
            <polygon points="-10,12 10,12 8,2 -8,2" fill="#FAFAFA" fillOpacity="0.82" />
            <rect x="-20" y="26" width="40" height="5" rx="1.5" fill="#7C2D12" />
          </g>
        ))}

        {/* obj_worker_ppe: bbox [0.74, 0.37, 0.86, 0.80] => x: 947..1101, y: 266..576 */}
        <g>
          <ellipse cx="1024" cy="566" rx="44" ry="10" fill="#000000" fillOpacity="0.52" />
          {/* Legs */}
          <path d="M1004 446 L998 556 H1016 L1024 468 L1032 556 H1050 L1044 446 Z" fill="#1E2530" stroke="#334155" strokeWidth="1.2" />
          {/* Torso + Hi-Vis Vest */}
          <path d="M988 346 H1060 L1066 448 H982 Z" fill="#233228" stroke="#3F6248" strokeWidth="1.4" />
          <rect x="994" y="362" width="60" height="72" rx="4" fill="#A3E635" fillOpacity="0.34" stroke="#BEF264" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="994" y="396" width="60" height="6" fill="#E4E4E7" fillOpacity="0.65" />
          <rect x="994" y="414" width="60" height="6" fill="#E4E4E7" fillOpacity="0.65" />
          {/* Arms */}
          <path d="M988 354 L968 418" stroke="#2D3748" strokeWidth="16" strokeLinecap="round" />
          <path d="M1060 354 L1080 418" stroke="#2D3748" strokeWidth="16" strokeLinecap="round" />
          {/* Head + Domed Safety Hard Hat */}
          <circle cx="1024" cy="312" r="20" fill="#475569" />
          <path d="M998 308 C1000 282 1048 282 1050 308 Z" fill="#10B981" stroke="#6EE7B7" strokeWidth="1.5" />
          <rect x="993" y="305" width="62" height="5.5" rx="2.5" fill="#10B981" />
        </g>

        {/* Camera Telemetry Stamp */}
        <text x="20" y="700" fill="#FFFFFF" fillOpacity="0.34" fontSize="12" fontFamily="JetBrains Mono, monospace">
          CAM-04 // WAREHOUSE-BAY-04 // 1920x1080 30FPS
        </text>
      </svg>
    );
  }

  if (scenarioId === 'cctv-perimeter') {
    return (
      <svg
        viewBox="0 0 1280 720"
        className="h-full w-full block"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="North Loading Gate dusk CCTV perimeter scene"
      >
        <defs>
          <linearGradient id="cctv-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090D14" />
            <stop offset="52%" stopColor="#121926" />
            <stop offset="100%" stopColor="#0B0E14" />
          </linearGradient>
          <radialGradient id="cctv-sconce" cx="56%" cy="22%" r="42%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="van-beam" x1="1" y1="0.5" x2="0" y2="0.5">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Twilight Wall & Concrete Apron */}
        <rect width="1280" height="472" fill="url(#cctv-sky)" />
        <rect y="472" width="1280" height="248" fill="#0D1016" />
        <rect width="1280" height="720" fill="url(#cctv-sconce)" />

        {/* Perimeter Slatted Security Gate (Left & Far Right) */}
        <g stroke="#242C3A" strokeWidth="3">
          {Array.from({ length: 18 }, (_, i) => 40 + i * 28).map((x) => (
            <line key={x} x1={x} y1="90" x2={x} y2="472" />
          ))}
          <line x1="20" y1="110" x2="540" y2="110" strokeWidth="5" />
          <line x1="20" y1="290" x2="540" y2="290" strokeWidth="4" />
        </g>

        {/* Building Concrete Facade around Service Door */}
        <rect x="540" y="64" width="660" height="412" fill="#141821" stroke="#242B38" strokeWidth="2" />
        <g stroke="#1E2430" strokeWidth="1.2">
          {[140, 220, 300, 380].map((y) => (
            <line key={y} x1="540" y1={y} x2="1200" y2={y} />
          ))}
        </g>

        {/* Asphalt Perspective Lines */}
        <g stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1">
          {[515, 570, 635].map((y) => (
            <line key={y} x1="0" y1={y} x2="1280" y2={y} />
          ))}
          <line x1="560" y1="472" x2="360" y2="720" />
          <line x1="880" y1="472" x2="1080" y2="720" />
        </g>

        {/* obj_door: bbox [0.47, 0.18, 0.65, 0.72] => x: 602..832, y: 130..518 */}
        <g>
          {/* Concrete recessed portal frame */}
          <rect x="614" y="146" width="206" height="354" rx="2" fill="#0B0E14" stroke="#334155" strokeWidth="3" />
          {/* Steel security door */}
          <rect x="634" y="196" width="166" height="296" fill="#1C2330" stroke="#3B475C" strokeWidth="2" />
          <rect x="652" y="216" width="130" height="104" fill="#151B25" stroke="#2B3547" strokeWidth="1.5" />
          {/* Door push bar & keypad */}
          <rect x="658" y="352" width="118" height="9" rx="2" fill="#64748B" />
          <rect x="806" y="330" width="10" height="24" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <circle cx="811" cy="336" r="2.2" fill="#10B981" />
          {/* Overhead sconce fixture & signage */}
          <rect x="682" y="158" width="70" height="14" rx="3" fill="#2A3242" />
          <rect x="692" y="168" width="50" height="5" rx="2" fill="#FDE68A" fillOpacity="0.85" />
          <text x="648" y="188" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
            NORTH SERVICE 02
          </text>
        </g>

        {/* obj_van: bbox [0.06, 0.34, 0.40, 0.74] => x: 77..512, y: 245..533 */}
        <g>
          {/* Idling headlight wash left */}
          <polygon points="94,434 0,468 0,536 94,486" fill="url(#van-beam)" />
          <ellipse cx="294" cy="518" rx="196" ry="18" fill="#000000" fillOpacity="0.62" />
          {/* Cargo Van Main Body (Pale Slate/White in dusk lighting) */}
          <path
            d="M112 362 L146 276 C154 262 172 256 196 256 H468 C488 256 498 268 498 292 V488 H94 V414 C94 388 102 372 112 362 Z"
            fill="#94A3B8"
            fillOpacity="0.48"
            stroke="#CBD5E1"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          {/* Side panel & cab window */}
          <path d="M144 352 L170 282 H246 V352 Z" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
          <rect x="264" y="286" width="214" height="128" rx="2" fill="#CBD5E1" fillOpacity="0.14" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1.2" />
          {/* Rear door seam & partial plate zone */}
          <line x1="470" y1="262" x2="470" y2="484" stroke="#334155" strokeWidth="2" />
          <rect x="476" y="424" width="16" height="24" rx="1.5" fill="#E2E8F0" fillOpacity="0.3" />
          {/* Active Brake / Tail Light & Front Headlight */}
          <rect x="488" y="376" width="11" height="32" rx="2" fill="#F43F5E" />
          <circle cx="494" cy="392" r="22" fill="#F43F5E" fillOpacity="0.18" />
          <rect x="94" y="410" width="12" height="24" rx="2" fill="#F8FAFC" />
          {/* Bumpers & Wheels */}
          <rect x="88" y="472" width="416" height="18" rx="4" fill="#1E2430" />
          <circle cx="176" cy="492" r="36" fill="#0D1016" stroke="#475569" strokeWidth="6" />
          <circle cx="176" cy="492" r="15" fill="#334155" />
          <circle cx="424" cy="492" r="36" fill="#0D1016" stroke="#475569" strokeWidth="6" />
          <circle cx="424" cy="492" r="15" fill="#334155" />
        </g>

        {/* obj_bag: bbox [0.57, 0.62, 0.69, 0.79] => x: 730..883, y: 446..569 */}
        <g>
          <ellipse cx="806" cy="554" rx="64" ry="12" fill="#000000" fillOpacity="0.65" />
          {/* Dark Duffel Bag resting by door threshold */}
          <rect x="746" y="486" width="122" height="66" rx="16" fill="#181C24" stroke="#475569" strokeWidth="2" />
          <path d="M778 486 C782 458 830 458 834 486" fill="none" stroke="#64748B" strokeWidth="4" />
          <line x1="752" y1="510" x2="862" y2="510" stroke="#334155" strokeWidth="2" />
          <rect x="774" y="486" width="10" height="66" fill="#262E3D" />
          <rect x="828" y="486" width="10" height="66" fill="#262E3D" />
          <rect x="798" y="505" width="16" height="8" rx="1.5" fill="#94A3B8" fillOpacity="0.5" />
        </g>

        {/* obj_person: bbox [0.73, 0.28, 0.86, 0.76] => x: 934..1101, y: 202..547 */}
        <g>
          <ellipse cx="1018" cy="534" rx="50" ry="11" fill="#000000" fillOpacity="0.58" />
          {/* Striding legs */}
          <path d="M998 390 L976 526 H998 L1018 424 L1040 526 H1062 L1038 390 Z" fill="#181E29" stroke="#334155" strokeWidth="1.3" />
          {/* Hoodie torso */}
          <path d="M976 286 C986 268 1048 268 1058 286 L1066 398 H970 Z" fill="#1F2735" stroke="#475569" strokeWidth="1.5" />
          {/* Arms swinging */}
          <path d="M978 298 L954 374" stroke="#1F2735" strokeWidth="18" strokeLinecap="round" />
          <path d="M1056 298 L1078 368" stroke="#1F2735" strokeWidth="18" strokeLinecap="round" />
          {/* Hooded Head Silhouette */}
          <path d="M992 274 C988 228 1048 228 1044 274 Z" fill="#273142" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="1018" cy="258" r="14" fill="#11161F" />
        </g>

        {/* IR Dusk Camera Stamp */}
        <text x="20" y="700" fill="#FFFFFF" fillOpacity="0.34" fontSize="12" fontFamily="JetBrains Mono, monospace">
          CAM-N1 // NORTH-LOADING-GATE // 21:14:09 UTC · IR-DUSK
        </text>
      </svg>
    );
  }

  // Scenario 3: retail-shelf
  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full block"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Aisle 7 Beverage Bay retail shelf stockout scene"
    >
      <defs>
        <linearGradient id="rt-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1015" />
          <stop offset="100%" stopColor="#090B0E" />
        </linearGradient>
      </defs>

      <rect width="1280" height="720" fill="url(#rt-bg)" />

      {/* Store Floor Perspective Tiles */}
      <rect y="608" width="1280" height="112" fill="#11141B" />
      <g stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1">
        <line x1="0" y1="646" x2="1280" y2="646" />
        <line x1="0" y1="686" x2="1280" y2="686" />
        {[120, 320, 520, 720, 920, 1120].map((x) => (
          <line key={x} x1={x} y1="608" x2={x - 45} y2="720" />
        ))}
      </g>

      {/* Overhead Aisle 7 Signage */}
      <rect x="334" y="24" width="286" height="36" rx="5" fill="#171C24" stroke="#2D3646" strokeWidth="1.5" />
      <text x="358" y="47" fill="#E4E4E7" fontSize="14" fontFamily="JetBrains Mono, monospace" letterSpacing="1.8">
        AISLE 07 · BEVERAGE BAY
      </text>

      {/* Gondola Backboard & Structural Side Uprights */}
      <rect x="116" y="88" width="718" height="522" rx="4" fill="#12161E" stroke="#2A3140" strokeWidth="2" />
      {/* Pegboard subtle dots in middle empty shelf */}
      <g fill="#283040">
        {Array.from({ length: 16 }, (_, c) =>
          Array.from({ length: 4 }, (_, r) => (
            <circle key={`${c}-${r}`} cx={162 + c * 42} cy={292 + r * 28} r="1.8" />
          ))
        )}
      </g>

      {/* 3 Horizontal Shelf Decks & Price Tag Strips */}
      {[238, 412, 594].map((y) => (
        <g key={y}>
          <rect x="122" y={y} width="706" height="14" fill="#252C38" stroke="#3B4558" strokeWidth="1" />
          <rect x="126" y={y + 4} width="698" height="5" fill="#475569" fillOpacity="0.45" />
        </g>
      ))}

      {/* obj_top_shelf: bbox [0.10, 0.14, 0.64, 0.34] => x: 128..819, y: 101..245 (92% full) */}
      <g>
        {Array.from({ length: 18 }, (_, i) => {
          const x = 142 + i * 36.5;
          const isMissing = i === 15;
          if (isMissing) return null;
          const tint = i % 3 === 0 ? '#10B981' : i % 3 === 1 ? '#38BDF8' : '#E2E8F0';
          return (
            <g key={i}>
              <rect x={x} y="140" width="26" height="98" rx="4" fill="#1E2530" stroke="#475569" strokeWidth="1.2" />
              <rect x={x + 6} y="122" width="14" height="18" rx="2" fill="#2B3444" />
              <rect x={x + 7} y="116" width="12" height="7" rx="1.5" fill={tint} fillOpacity="0.7" />
              <rect x={x + 2} y="166" width="22" height="36" fill={tint} fillOpacity="0.28" />
            </g>
          );
        })}
      </g>

      {/* obj_gap: bbox [0.10, 0.37, 0.64, 0.58] => x: 128..819, y: 266..418 (<35% stocked — glaring empty middle gap!) */}
      <g>
        {/* Left straggler bottles (4 units) */}
        {[0, 1, 2, 3].map((i) => {
          const x = 142 + i * 36.5;
          return (
            <g key={`l-${i}`}>
              <rect x={x} y="314" width="26" height="98" rx="4" fill="#1E2530" stroke="#475569" strokeWidth="1.2" />
              <rect x={x + 6} y="296" width="14" height="18" rx="2" fill="#2B3444" />
              <rect x={x + 2} y="340" width="22" height="34" fill="#F59E0B" fillOpacity="0.32" />
            </g>
          );
        })}
        {/* Empty facing markers across the depleted eye-level gap */}
        {Array.from({ length: 11 }, (_, i) => (
          <rect
            key={`gap-${i}`}
            x={292 + i * 38}
            y="400"
            width="28"
            height="10"
            rx="1"
            fill="none"
            stroke="#F43F5E"
            strokeOpacity="0.38"
            strokeDasharray="3 3"
            strokeWidth="1.2"
          />
        ))}
        {/* Right straggler bottles (2 units) */}
        {[0, 1].map((i) => {
          const x = 736 + i * 36.5;
          return (
            <g key={`r-${i}`}>
              <rect x={x} y="314" width="26" height="98" rx="4" fill="#1E2530" stroke="#475569" strokeWidth="1.2" />
              <rect x={x + 6} y="296" width="14" height="18" rx="2" fill="#2B3444" />
              <rect x={x + 2} y="340" width="22" height="34" fill="#F59E0B" fillOpacity="0.32" />
            </g>
          );
        })}
      </g>

      {/* obj_bottom_shelf: bbox [0.10, 0.61, 0.64, 0.84] => x: 128..819, y: 439..605 (88% full bulk 12-packs) */}
      <g>
        {Array.from({ length: 6 }, (_, i) => {
          const x = 144 + i * 108;
          return (
            <g key={`bp-${i}`}>
              <rect x={x} y="468" width="96" height="126" rx="3" fill="#1E2633" stroke="#475569" strokeWidth="1.4" />
              <rect x={x + 8} y="484" width="80" height="34" rx="2" fill="#10B981" fillOpacity="0.22" />
              <rect x={x + 30} y="473" width="36" height="7" rx="3" fill="#0F172A" />
              <line x1={x + 12} y1="538" x2={x + 84} y2="538" stroke="#475569" strokeWidth="2" />
              <line x1={x + 12} y1="552" x2={x + 64} y2="552" stroke="#334155" strokeWidth="2" />
            </g>
          );
        })}
      </g>

      {/* obj_pallet_disp: bbox [0.69, 0.28, 0.92, 0.84] => x: 883..1178, y: 202..605 */}
      <g>
        {/* Display base pallet */}
        <rect x="898" y="576" width="262" height="24" rx="2" fill="#1E3A5F" stroke="#3B82F6" strokeOpacity="0.4" strokeWidth="1.2" />
        {/* Promo Header Sign */}
        <rect x="928" y="218" width="204" height="58" rx="4" fill="#17212B" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.5" />
        <text x="954" y="246" fill="#10B981" fontSize="13" fontFamily="JetBrains Mono, monospace">
          ENDCAP RESERVE
        </text>
        <text x="962" y="264" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          18 CASES VERIFIED
        </text>
        {/* Stacked Promo Cases (3 cols x 4 rows) */}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => (
            <g key={`${row}-${col}`}>
              <rect
                x={908 + col * 82}
                y={292 + row * 70}
                width="76"
                height="64"
                rx="3"
                fill="#1D2430"
                stroke="#3E495D"
                strokeWidth="1.3"
              />
              <rect
                x={916 + col * 82}
                y={306 + row * 70}
                width="60"
                height="16"
                rx="1.5"
                fill="#10B981"
                fillOpacity="0.22"
              />
            </g>
          ))
        )}
      </g>

      <text x="20" y="700" fill="#FFFFFF" fillOpacity="0.34" fontSize="12" fontFamily="JetBrains Mono, monospace">
        CAM-A7 // AISLE-07-BEVERAGE // PLANOGRAM AUDIT
      </text>
    </svg>
  );
};

/* ── Helper to compute fallback scorecard when live sandbox response omits scorecard ── */
function deriveScorecard(res: SandboxAnalyzeResponse): AuditScorecard {
  if (res.scorecard) return res.scorecard;
  const highRiskCount = res.objects.filter((o) => (o.cascade_risk ?? 0) >= 0.6).length;
  const score = Math.max(58, 94 - highRiskCount * 11);
  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'D';
  const risk_level = highRiskCount >= 2 ? 'high' : highRiskCount === 1 ? 'elevated' : 'low';
  return {
    score,
    grade,
    risk_level,
    action_items:
      highRiskCount > 0
        ? [
            `Review ${highRiskCount} elevated-risk object reticle(s) detected in uploaded frame.`,
            'Create a free CORE account to save this frame to persistent KernelPool memory and export unbranded PDFs.',
          ]
        : [
            'All detected objects remain within nominal stability thresholds.',
            'Connect Watch Rules or upload 50 MB video clips in the full CORE Studio.',
          ],
  };
}

/* ── Executive PDF Preview Modal ── */
const SamplePdfModal: React.FC<{
  open: boolean;
  onClose: () => void;
  scenario: DemoScenario;
  liveResult: SandboxAnalyzeResponse | null;
  uploadedPreviewUrl: string | null;
  reducedMotion: boolean;
}> = ({ open, onClose, scenario, liveResult, uploadedPreviewUrl, reducedMotion }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const objects = liveResult ? liveResult.objects : scenario.objects;
  const scorecard = liveResult ? deriveScorecard(liveResult) : scenario.scorecard;
  const title = liveResult ? `Uploaded Photo — ${scenario.shortLabel} Audit` : scenario.title;
  const sceneText = liveResult ? liveResult.scene_description : scenario.sceneDescription;
  const highRiskCount = objects.filter((o) => (o.cascade_risk ?? 0) >= 0.6).length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Executive PDF Audit Report Preview"
          onClick={onClose}
        >
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-2xl"
          >
            {/* Modal Chrome */}
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-[var(--primary)]" />
                <span className="text-[13px] font-medium text-[var(--fg-primary)]">
                  Executive PDF Audit Preview
                </span>
                <span className="hidden sm:inline-flex rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                  /r/{scenario.sampleSlug}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close PDF preview"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] text-[var(--muted-foreground)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Simulated Crisp Printable PDF Sheet */}
            <div className="flex-1 overflow-y-auto bg-[var(--surface-elevated)] p-4 sm:p-6">
              <div className="mx-auto max-w-2xl rounded-[6px] border border-[#E4E4E7] bg-white p-5 sm:p-7 text-[#0E0E11] shadow-sm">
                {/* Report Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E4E7] pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-2 w-2 rounded-[2px] bg-[#10B981]" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0D9668]">
                        CORE EXECUTIVE AUDIT REPORT · {scenario.preset.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[18px] font-semibold tracking-[-0.02em] text-[#0E0E11]">
                      {title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] text-[#6D6D75] tabular-nums">
                      Engine: V2 OVIS + BoltzMind ·{' '}
                      {liveResult ? `${liveResult.elapsed_ms}ms frame audit` : scenario.clipMeta}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-[8px] border border-[#E4E4E7] bg-[#F9F9FB] px-3 py-2">
                    <div className="text-right">
                      <div className="font-mono text-[10px] uppercase text-[#6D6D75]">Scorecard</div>
                      <div className="font-mono text-[18px] font-semibold leading-tight text-[#0E0E11] tabular-nums">
                        {scorecard.score}
                        <span className="text-[12px] font-normal text-[#6D6D75]">/100</span>
                      </div>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-[#0E0E11] font-mono text-[15px] font-semibold text-white">
                      {scorecard.grade}
                    </div>
                  </div>
                </div>

                {/* Burned-In Snapshot Evidence */}
                <div className="mt-4 overflow-hidden rounded-[6px] border border-[#E4E4E7] bg-[#0B0C0F]">
                  <div className="relative aspect-[16/9] w-full">
                    {liveResult && uploadedPreviewUrl ? (
                      <img
                        src={uploadedPreviewUrl}
                        alt="PDF report evidence frame"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <ArchitecturalSceneSvg scenarioId={scenario.id} />
                    )}
                    {objects.map((obj) => {
                      const [x1, y1, x2, y2] = obj.bbox;
                      const high = (obj.cascade_risk ?? 0) >= 0.6;
                      return (
                        <div
                          key={obj.id}
                          style={{
                            left: `${x1 * 100}%`,
                            top: `${y1 * 100}%`,
                            width: `${(x2 - x1) * 100}%`,
                            height: `${(y2 - y1) * 100}%`,
                            borderColor: high ? '#F43F5E' : '#10B981',
                          }}
                          className="absolute border"
                        >
                          <span
                            className={`absolute left-0 top-0 -translate-y-full px-1 py-0.5 font-mono text-[8px] font-medium text-white ${
                              high ? 'bg-[#F43F5E]' : 'bg-[#0D9668]'
                            }`}
                          >
                            {obj.track_id || obj.id} · {Math.round(obj.confidence * 100)}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Executive Summary */}
                <div className="mt-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6D6D75]">
                    Grounded Scene Summary
                  </div>
                  <p className="mt-1 text-[12.5px] leading-[1.55] text-[#27272A]">{sceneText}</p>
                </div>

                {/* Object Inventory Table */}
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6D6D75]">
                      Detected ObjectKernels ({objects.length})
                    </span>
                    <span className="font-mono text-[10px] text-[#6D6D75] tabular-nums">
                      High-Risk Flags: {highRiskCount}
                    </span>
                  </div>
                  <div className="mt-1.5 overflow-hidden rounded-[6px] border border-[#E4E4E7]">
                    <table className="w-full text-left text-[11.5px]">
                      <thead className="bg-[#F9F9FB] font-mono text-[10px] uppercase text-[#6D6D75]">
                        <tr>
                          <th className="px-2.5 py-1.5">Kernel</th>
                          <th className="px-2.5 py-1.5">Label</th>
                          <th className="px-2.5 py-1.5 text-right">Conf</th>
                          <th className="px-2.5 py-1.5 text-right">Risk</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E4E4E7] tabular-nums">
                        {objects.map((obj, idx) => {
                          const riskPct = Math.round((obj.cascade_risk ?? 0) * 100);
                          return (
                            <tr key={obj.id || idx}>
                              <td className="px-2.5 py-1.5 font-mono text-[10.5px] text-[#6D6D75]">
                                {obj.track_id || `KRN-${100 + idx}`}
                              </td>
                              <td className="px-2.5 py-1.5 font-medium text-[#0E0E11]">{obj.label}</td>
                              <td className="px-2.5 py-1.5 text-right font-mono">
                                {Math.round(obj.confidence * 100)}%
                              </td>
                              <td
                                className={`px-2.5 py-1.5 text-right font-mono font-semibold ${
                                  riskPct >= 60 ? 'text-[#E11D48]' : 'text-[#0D9668]'
                                }`}
                              >
                                {riskPct}%
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Action Items */}
                <div className="mt-4 rounded-[6px] border border-[#E4E4E7] bg-[#F9F9FB] p-3">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6D6D75]">
                    Recommended Action Items
                  </div>
                  <ul className="mt-1.5 space-y-1 text-[12px] text-[#27272A]">
                    {scorecard.action_items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9668]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E4E4E7] pt-3 font-mono text-[10px] text-[#6D6D75]">
                  <span>Unbranded &amp; Custom-Logo PDFs unlocked on Pro / Business</span>
                  <span>CORE Visual Memory Engine</span>
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 items-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 text-[12.5px] font-medium text-[var(--fg-primary)] hover:border-[var(--border-hover)]"
              >
                Close Preview
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={LINKS.report(scenario.sampleSlug)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 text-[12.5px] font-medium text-[var(--fg-primary)] hover:border-[var(--border-hover)]"
                >
                  <span>Open Live /r/ Report</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={LINKS.signup}
                  className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-[var(--fg-primary)] px-3.5 text-[12.5px] font-medium text-[var(--bg-canvas)] hover:opacity-90"
                >
                  <span>Export Unbranded PDFs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ── Main HeroWorkbench Component ── */
export const HeroWorkbench: React.FC<HeroWorkbenchProps> = ({ mcpInfo }) => {
  const reducedMotion = Boolean(useReducedMotion());

  // Track switcher
  const [activeTrack, setActiveTrack] = useState<HeroTrack>('studio');

  // Track A: Demo scenarios + spatial canvas state
  const [scenarioId, setScenarioId] = useState<DemoScenario['id']>('warehouse-ppe');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('summary');
  const [showBoxes, setShowBoxes] = useState(true);
  const [showRelations, setShowRelations] = useState(true);
  const [showRiskReticles, setShowRiskReticles] = useState(true);
  const [zoom, setZoom] = useState<ZoomLevel>(1);

  // Hover & click lock state (bidirectional between canvas & right inspector)
  const [hoveredObjId, setHoveredObjId] = useState<string | null>(null);
  const [lockedObjId, setLockedObjId] = useState<string | null>(null);

  // Video risk timeline scrubber state
  const [selectedTimelineIdx, setSelectedTimelineIdx] = useState<number | null>(null);

  // Scanline sweep pulse on demo scenario switch (~900ms)
  const [isScanSweeping, setIsScanSweeping] = useState(false);
  const scanTimerRef = useRef<number | null>(null);

  // Live Zero-Signup Photo Upload state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [uploadedImageAspect, setUploadedImageAspect] = useState<number | null>(null);
  const [liveResult, setLiveResult] = useState<SandboxAnalyzeResponse | null>(null);
  const [uploadError, setUploadError] = useState<{
    message: string;
    showSignupCta?: boolean;
  } | null>(null);

  // ODIN interactive follow-up state
  const [odinMessages, setOdinMessages] = useState<{ q: string; a: string }[]>([]);
  const [odinThinking, setOdinThinking] = useState(false);
  const odinTimerRef = useRef<number | null>(null);

  // PDF Preview Modal
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  // Track B: Developer API & MCP state
  const tools = useMemo(
    () => (mcpInfo.tools && mcpInfo.tools.length > 0 ? mcpInfo.tools : []),
    [mcpInfo.tools]
  );
  const [selectedToolName, setSelectedToolName] = useState<string>(
    tools.find((t) => t.name === 'core_search_memory')?.name || tools[0]?.name || 'core_search_memory'
  );
  const [devCodeTab, setDevCodeTab] = useState<DevCodeTab>('mcp-call');
  const [byokProvider, setByokProvider] = useState<ByokProviderId>('gemini');

  // Copy feedback -> drives DotMatrix to 'success'
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const activeScenario = useMemo(
    () => DEMO_SCENARIOS.find((s) => s.id === scenarioId) || DEMO_SCENARIOS[0],
    [scenarioId]
  );

  const activeObjects: SandboxObject[] = useMemo(
    () => (liveResult ? liveResult.objects : activeScenario.objects),
    [liveResult, activeScenario]
  );

  const activeScorecard = useMemo(
    () => (liveResult ? deriveScorecard(liveResult) : activeScenario.scorecard),
    [liveResult, activeScenario]
  );

  const activeTimelinePoint = useMemo(() => {
    if (liveResult || selectedTimelineIdx === null) return null;
    return activeScenario.timeline[selectedTimelineIdx] || null;
  }, [liveResult, selectedTimelineIdx, activeScenario]);

  const peakTimelinePoint = useMemo(() => {
    return activeScenario.timeline.reduce(
      (max, pt) => (pt.risk > max.risk ? pt : max),
      activeScenario.timeline[0]
    );
  }, [activeScenario]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (odinTimerRef.current) window.clearTimeout(odinTimerRef.current);
    };
  }, []);

  const triggerScanSweep = useCallback(() => {
    if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
    setIsScanSweeping(true);
    scanTimerRef.current = window.setTimeout(() => {
      setIsScanSweeping(false);
    }, 900);
  }, []);

  const handleSelectScenario = (nextId: DemoScenario['id']) => {
    setLiveResult(null);
    setUploadedPreviewUrl(null);
    setUploadedImageAspect(null);
    setUploadError(null);
    setHoveredObjId(null);
    setLockedObjId(null);
    setSelectedTimelineIdx(null);
    setOdinMessages([]);
    setOdinThinking(false);
    setZoom(1);
    setScenarioId(nextId);
    triggerScanSweep();
  };

  const handleBackToDemos = () => {
    setLiveResult(null);
    setUploadedPreviewUrl(null);
    setUploadedImageAspect(null);
    setUploadError(null);
    setHoveredObjId(null);
    setLockedObjId(null);
    setSelectedTimelineIdx(null);
    setZoom(1);
    triggerScanSweep();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset input so re-uploading the same file works cleanly
    e.target.value = '';
    if (!file) return;

    setUploadError(null);

    if (file.size > MAX_SANDBOX_FILE_BYTES) {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setUploadError({
        message: `Selected image is ${sizeMb} MB — the zero-signup sandbox accepts photos up to 4 MB. Start a free CORE account for 10 MB images, 50 MB videos, and 30-photo batches.`,
        showSignupCta: true,
      });
      return;
    }

    try {
      setIsUploading(true);
      setHoveredObjId(null);
      setLockedObjId(null);
      setSelectedTimelineIdx(null);
      setZoom(1);

      const base64 = await fileToBase64DataUrl(file);
      setUploadedPreviewUrl(base64);
      setUploadedImageAspect(null);

      const result = await analyzeSandboxPhoto(base64, activeScenario.preset);
      setLiveResult(result);
      setInspectorTab('summary');
    } catch (err) {
      if (err instanceof SandboxRateLimitError) {
        setUploadError({
          message: err.message,
          showSignupCta: true,
        });
      } else {
        setUploadError({
          message:
            err instanceof Error
              ? err.message
              : 'Could not analyze photo right now. Please try again or start a free account.',
          showSignupCta: false,
        });
      }
      // Clear preview if no prior live result succeeded
      if (!liveResult) {
        setUploadedPreviewUrl(null);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleCopy = useCallback(async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    setCopiedId(id);
    copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
  }, []);

  const handleAskOdinFollowUp = (item: { q: string; a: string }) => {
    if (odinThinking) return;
    if (odinMessages.some((m) => m.q === item.q)) return;
    setOdinThinking(true);
    if (odinTimerRef.current) window.clearTimeout(odinTimerRef.current);
    odinTimerRef.current = window.setTimeout(() => {
      setOdinMessages((prev) => [...prev, item]);
      setOdinThinking(false);
    }, 550);
  };

  // Focus logic: hover overrides lock, which overrides timeline highlight
  const primaryFocusId = hoveredObjId ?? lockedObjId;
  const highlightedIdsSet = useMemo(() => {
    if (primaryFocusId) return new Set([primaryFocusId]);
    if (activeTimelinePoint?.highlightIds && activeTimelinePoint.highlightIds.length > 0) {
      return new Set(activeTimelinePoint.highlightIds);
    }
    return null;
  }, [primaryFocusId, activeTimelinePoint]);

  const focusedObject = useMemo(
    () => activeObjects.find((o) => o.id === primaryFocusId) || null,
    [activeObjects, primaryFocusId]
  );

  // Live reactive DotMatrix state for top Workbench chrome bar
  const dotState: DotMatrixState = useMemo(() => {
    if (isUploading || isScanSweeping) return 'scanning';
    if (copiedId) return 'success';
    if (odinThinking) return 'thinking';

    if (activeTrack === 'studio') {
      if (focusedObject) {
        return (focusedObject.cascade_risk ?? 0) >= 0.6 ? 'alert' : 'tracking';
      }
      if (activeTimelinePoint) {
        return activeTimelinePoint.risk >= 60 ? 'alert' : 'tracking';
      }
      return 'idle';
    }

    return 'idle';
  }, [isUploading, isScanSweeping, copiedId, odinThinking, activeTrack, focusedObject, activeTimelinePoint]);

  // Dynamic status readout paired with DotMatrix
  const statusTelemetry = useMemo(() => {
    if (isUploading) return 'SCANNING UPLOADED PHOTO · V2 OVIS';
    if (isScanSweeping) return `ANALYZING FRAME · ${activeScenario.preset.toUpperCase()}`;
    if (copiedId) return 'COPIED TO CLIPBOARD · READY';
    if (odinThinking) return 'ODIN THINKING · GROUNDING KERNELPOOL';

    if (activeTrack === 'studio') {
      if (focusedObject) {
        const riskPct = Math.round((focusedObject.cascade_risk ?? 0) * 100);
        const tag = focusedObject.track_id || focusedObject.id.toUpperCase();
        return riskPct >= 60
          ? `ALERT · ${tag} · CASCADE RISK ${riskPct}%`
          : `TRACKING · ${tag} · ${Math.round(focusedObject.confidence * 100)}% CONF`;
      }
      if (activeTimelinePoint) {
        return activeTimelinePoint.risk >= 60
          ? `ALERT · ${activeTimelinePoint.timeLabel} · RISK ${activeTimelinePoint.risk}%`
          : `TIMELINE · ${activeTimelinePoint.timeLabel} · ${activeTimelinePoint.event || 'NOMINAL'}`;
      }
      return liveResult
        ? `LIVE SANDBOX · ${liveResult.objects.length} OBJECTS · ${liveResult.elapsed_ms}MS`
        : `READY · ${activeScenario.shortLabel.toUpperCase()} · KERNELPOOL V2`;
    }

    return `MCP READY · ${mcpInfo.name.toUpperCase()} v${mcpInfo.version}`;
  }, [
    isUploading,
    isScanSweeping,
    copiedId,
    odinThinking,
    activeTrack,
    focusedObject,
    activeTimelinePoint,
    liveResult,
    activeScenario,
    mcpInfo,
  ]);

  // Skydive zoom transform-origin tracks focused bounding box smoothly
  const zoomOrigin = useMemo(() => {
    if (zoom === 1) return '50% 50%';
    if (focusedObject) {
      const [x1, y1, x2, y2] = focusedObject.bbox;
      return `${((x1 + x2) / 2) * 100}% ${((y1 + y2) / 2) * 100}%`;
    }
    if (activeTimelinePoint?.highlightIds?.[0]) {
      const target = activeObjects.find((o) => o.id === activeTimelinePoint.highlightIds?.[0]);
      if (target) {
        const [x1, y1, x2, y2] = target.bbox;
        return `${((x1 + x2) / 2) * 100}% ${((y1 + y2) / 2) * 100}%`;
      }
    }
    return '50% 50%';
  }, [zoom, focusedObject, activeTimelinePoint, activeObjects]);

  // Inspector API/MCP mini preview code for active scenario
  const scenarioApiSnippet = useMemo(() => {
    if (liveResult) {
      return `POST ${APP_URL}/api/sandbox/analyze
Content-Type: application/json

{
  "preset": "${activeScenario.preset}",
  "image_base64": "data:image/jpeg;base64,..."
}

// Response (${liveResult.elapsed_ms}ms · ${liveResult.objects.length} objects)
{
  "preset": "${liveResult.preset}",
  "objects": ${liveResult.objects.length},
  "sandbox_remaining": ${liveResult.sandbox_remaining ?? 4}
}`;
    }
    return `curl -X POST "${APP_URL}/api/predict/video" \\
  -H "Authorization: Bearer core_YOUR_API_KEY" \\
  -F "file=@${activeScenario.id}.mp4" \\
  -F "preset=${activeScenario.preset}" \\
  -F "async_job=true"

# Or query persistent KernelPool via Native MCP:
POST ${APP_URL}/api/mcp
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"core_chat_memory","arguments":{"query":"${activeScenario.odinQuestion}"}}}`;
  }, [liveResult, activeScenario]);

  // Track B active payloads
  const activeToolExample = useMemo(() => {
    const fallback = MCP_TOOL_EXAMPLES.core_search_memory;
    return MCP_TOOL_EXAMPLES[selectedToolName] || fallback;
  }, [selectedToolName]);

  const activeByok = useMemo(
    () => BYOK_PROVIDERS.find((p) => p.id === byokProvider) || BYOK_PROVIDERS[0],
    [byokProvider]
  );

  const activeDevPayloadText = useMemo(() => {
    if (devCodeTab === 'mcp-call') {
      return JSON.stringify(activeToolExample.request, null, 2);
    }
    if (devCodeTab === 'mcp-config') {
      return CODE_SNIPPETS.mcpConfig;
    }
    if (devCodeTab === 'python') {
      const providerNote =
        byokProvider === 'gemini'
          ? `# Vision Provider: Managed Gemini 2.5 Flash (default)\n`
          : `# Vision Provider: ${activeByok.label} (Fernet-encrypted BYOK Vault)\n`;
      return providerNote + CODE_SNIPPETS.pythonSdk;
    }
    const providerFlag =
      byokProvider === 'gemini'
        ? ''
        : ` \\\n  -H "X-CORE-Provider: ${byokProvider}" # Fernet Vault BYOK (${activeByok.model})`;
    return CODE_SNIPPETS.curlVideo.replace(
      '-F "async_job=true"',
      `-F "async_job=true"${providerFlag}`
    );
  }, [devCodeTab, activeToolExample, byokProvider, activeByok]);

  // Notable clickable timeline pills for the active scenario
  const notableTimelineEvents = useMemo(() => {
    const pts = activeScenario.timeline;
    const indices = new Set<number>();
    pts.forEach((p, idx) => {
      if (p.risk >= 60) indices.add(idx);
    });
    if (pts.length > 2) indices.add(Math.min(2, pts.length - 1));
    if (pts.length > 0) indices.add(pts.length - 1);
    return Array.from(indices)
      .sort((a, b) => a - b)
      .slice(0, 3)
      .map((idx) => ({ idx, point: pts[idx] }));
  }, [activeScenario]);

  const maxTimelineSec = activeScenario.timeline[activeScenario.timeline.length - 1]?.timeSec ?? 22;

  // Compute exact fitted aspect box for live uploaded photo so normalized boxes stay 100% aligned
  const uploadedStageStyle = useMemo<React.CSSProperties>(() => {
    if (!uploadedImageAspect) return { width: '100%', height: '100%' };
    const viewportAspect = 16 / 9;
    if (uploadedImageAspect >= viewportAspect) {
      return {
        width: '100%',
        aspectRatio: `${uploadedImageAspect}`,
      };
    }
    return {
      height: '100%',
      aspectRatio: `${uploadedImageAspect}`,
    };
  }, [uploadedImageAspect]);

  // Render Bounding Boxes Overlay (shared by demo SVG & live uploaded photo)
  const renderBoundingBoxes = () => {
    if (!showBoxes) return null;
    return activeObjects.map((obj, idx) => {
      const [rawX1, rawY1, rawX2, rawY2] = obj.bbox;
      const x1 = Math.max(0, Math.min(1, rawX1));
      const y1 = Math.max(0, Math.min(1, rawY1));
      const x2 = Math.max(x1 + 0.02, Math.min(1, rawX2));
      const y2 = Math.max(y1 + 0.02, Math.min(1, rawY2));

      const riskVal = obj.cascade_risk ?? 0;
      const isHighRisk = riskVal >= 0.6;
      const strokeColor = isHighRisk ? '#F43F5E' : '#10B981';
      const isFocused = primaryFocusId === obj.id;
      const isHighlighted = highlightedIdsSet ? highlightedIdsSet.has(obj.id) : true;
      const dimmed = highlightedIdsSet !== null && !isHighlighted;
      const labelInside = y1 < 0.12;

      return (
        <div
          key={obj.id || `obj-${idx}`}
          role="button"
          tabIndex={0}
          aria-label={`${obj.label}, confidence ${Math.round(obj.confidence * 100)} percent${
            isHighRisk ? `, alert cascade risk ${Math.round(riskVal * 100)} percent` : ''
          }`}
          onMouseEnter={() => setHoveredObjId(obj.id)}
          onMouseLeave={() => setHoveredObjId((curr) => (curr === obj.id ? null : curr))}
          onFocus={() => setHoveredObjId(obj.id)}
          onBlur={() => setHoveredObjId((curr) => (curr === obj.id ? null : curr))}
          onClick={() => setLockedObjId((curr) => (curr === obj.id ? null : obj.id))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setLockedObjId((curr) => (curr === obj.id ? null : obj.id));
            }
          }}
          style={{
            left: `${x1 * 100}%`,
            top: `${y1 * 100}%`,
            width: `${(x2 - x1) * 100}%`,
            height: `${(y2 - y1) * 100}%`,
            opacity: dimmed ? 0.25 : 1,
            borderColor: isFocused
              ? strokeColor
              : isHighRisk
              ? 'rgba(244, 63, 94, 0.45)'
              : 'rgba(16, 185, 129, 0.38)',
            backgroundColor: isFocused
              ? isHighRisk
                ? 'rgba(244, 63, 94, 0.12)'
                : 'rgba(16, 185, 129, 0.11)'
              : isHighRisk
              ? 'rgba(244, 63, 94, 0.05)'
              : 'rgba(16, 185, 129, 0.04)',
          }}
          className="group/box absolute cursor-pointer border transition-all duration-150 focus:outline-none"
        >
          {/* Crisp 4-Corner L-Brackets */}
          <span
            style={{ borderColor: strokeColor }}
            className="pointer-events-none absolute -left-[1px] -top-[1px] h-2.5 w-2.5 border-l-2 border-t-2"
          />
          <span
            style={{ borderColor: strokeColor }}
            className="pointer-events-none absolute -right-[1px] -top-[1px] h-2.5 w-2.5 border-r-2 border-t-2"
          />
          <span
            style={{ borderColor: strokeColor }}
            className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-2.5 w-2.5 border-b-2 border-l-2"
          />
          <span
            style={{ borderColor: strokeColor }}
            className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-2.5 w-2.5 border-b-2 border-r-2"
          />

          {/* Center Risk / Lock-On Reticle */}
          {showRiskReticles && (isHighRisk || isFocused) && (
            <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span
                style={{ borderColor: strokeColor }}
                className="relative flex h-5 w-5 items-center justify-center rounded-full border border-dashed opacity-90"
              >
                <span
                  style={{ backgroundColor: strokeColor }}
                  className="h-1.5 w-1.5 rounded-full"
                />
              </span>
            </span>
          )}

          {/* Monospace Label Pill */}
          <div
            className={`pointer-events-none absolute left-0 flex max-w-[230px] items-center gap-1.5 whitespace-nowrap rounded-[4px] px-1.5 py-0.5 font-mono text-[9.5px] font-medium leading-none tracking-[0.01em] text-white shadow-sm ${
              labelInside ? 'top-1 left-1' : '-top-5'
            }`}
            style={{
              backgroundColor: isHighRisk
                ? isFocused
                  ? '#F43F5E'
                  : 'rgba(244, 63, 94, 0.88)'
                : isFocused
                ? '#10B981'
                : 'rgba(9, 9, 11, 0.84)',
              border: `1px solid ${strokeColor}`,
            }}
          >
            {obj.track_id && <span className="opacity-80">{obj.track_id}</span>}
            <span className="truncate">{obj.label}</span>
            <span className="tabular-nums opacity-90">{Math.round(obj.confidence * 100)}%</span>
          </div>

          {/* High-Risk Reticle Tag (bottom-right) */}
          {showRiskReticles && isHighRisk && (
            <div className="pointer-events-none absolute bottom-1 right-1 rounded-[4px] border border-[#F43F5E]/60 bg-[#09090B]/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#F43F5E] tabular-nums">
              RISK {Math.round(riskVal * 100)}%
            </div>
          )}
        </div>
      );
    });
  };

  // Render Spatial Relation Vectors (Demo mode only)
  const renderSpatialRelations = () => {
    if (!showRelations || liveResult || activeScenario.relations.length === 0) return null;

    const objMap = new Map(activeScenario.objects.map((o) => [o.id, o]));

    return (
      <>
        <svg
          viewBox="0 0 1280 720"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {activeScenario.relations.map((rel, idx) => {
            const fromObj = objMap.get(rel.from);
            const toObj = objMap.get(rel.to);
            if (!fromObj || !toObj) return null;

            const x1 = ((fromObj.bbox[0] + fromObj.bbox[2]) / 2) * 1280;
            const y1 = ((fromObj.bbox[1] + fromObj.bbox[3]) / 2) * 720;
            const x2 = ((toObj.bbox[0] + toObj.bbox[2]) / 2) * 1280;
            const y2 = ((toObj.bbox[1] + toObj.bbox[3]) / 2) * 720;

            const isHigh = (rel.risk ?? 0) >= 0.6;
            const stroke = isHigh ? '#F43F5E' : '#10B981';
            const relatedToFocus =
              !highlightedIdsSet ||
              highlightedIdsSet.has(rel.from) ||
              highlightedIdsSet.has(rel.to);

            return (
              <g key={`${rel.from}-${rel.to}-${idx}`} opacity={relatedToFocus ? 0.92 : 0.18}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={isHigh ? 2.2 : 1.6}
                  strokeDasharray="7 5"
                  className="animate-dash-flow"
                />
                <circle cx={x1} cy={y1} r="4" fill={stroke} />
                <circle cx={x2} cy={y2} r="4" fill={stroke} />
              </g>
            );
          })}
        </svg>

        {/* Crisp HTML Midpoint Relation Labels */}
        {activeScenario.relations.map((rel, idx) => {
          const fromObj = objMap.get(rel.from);
          const toObj = objMap.get(rel.to);
          if (!fromObj || !toObj) return null;

          const midX = ((fromObj.bbox[0] + fromObj.bbox[2] + toObj.bbox[0] + toObj.bbox[2]) / 4) * 100;
          const midY = ((fromObj.bbox[1] + fromObj.bbox[3] + toObj.bbox[1] + toObj.bbox[3]) / 4) * 100;
          const isHigh = (rel.risk ?? 0) >= 0.6;
          const relatedToFocus =
            !highlightedIdsSet ||
            highlightedIdsSet.has(rel.from) ||
            highlightedIdsSet.has(rel.to);

          return (
            <div
              key={`rel-lbl-${idx}`}
              style={{
                left: `${midX}%`,
                top: `${midY}%`,
                opacity: relatedToFocus ? 1 : 0.2,
              }}
              className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[5px] border px-1.5 py-0.5 font-mono text-[9.5px] font-medium backdrop-blur-sm transition-opacity ${
                isHigh
                  ? 'border-[#F43F5E]/55 bg-[#09090B]/90 text-[#FDA4AF]'
                  : 'border-[#10B981]/45 bg-[#09090B]/88 text-[#6EE7B7]'
              }`}
            >
              {rel.label}
            </div>
          );
        })}
      </>
    );
  };

  return (
    <section
      id="sandbox"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-grid-subtle pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Single Restrained Radial Top Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[780px] -translate-x-1/2 rounded-full bg-[#10B981]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Hero Editorial Header ── */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--muted-foreground)] shadow-hairline">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
            <span>12s Async Video Tracking · Executive PDF &amp; Webhooks · Native MCP Server</span>
          </div>

          <h1 className="mt-5 font-semibold text-4xl sm:text-6xl tracking-[-0.035em] leading-[1.06] text-[var(--fg-primary)]">
            Visual intelligence &amp; persistent memory for footage, teams, and AI agents.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] sm:text-[17px] leading-[1.6] text-[var(--muted-foreground)]">
            Run 12-second operational video audits with branded Executive PDFs and autonomous watch
            agents — or plug persistent KernelPool visual memory directly into Claude, Cursor, and
            production pipelines via REST API &amp; native MCP.
          </p>

          {/* Dual CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LINKS.signup}
              className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[var(--fg-primary)] px-5 text-[14px] font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
            >
              <span>Start Free — No Card Required</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={LINKS.docs}
              className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-5 text-[14px] font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]"
            >
              <Terminal className="h-4 w-4 text-[var(--primary)]" />
              <span>Explore REST API &amp; MCP</span>
            </a>
          </div>

          {/* Centered Framer Motion Track Switcher */}
          <div className="mt-9 flex justify-center">
            <div
              role="tablist"
              aria-label="CORE Workbench Track"
              className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-1 shadow-hairline"
            >
              {(
                [
                  { id: 'studio' as const, label: 'Visual Audit Studio', icon: Layers },
                  { id: 'developer' as const, label: 'Developer API & MCP', icon: Terminal },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const isActive = activeTrack === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTrack(id)}
                    className={`relative inline-flex items-center gap-2 rounded-[6px] px-4 py-1.5 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--fg-primary)]'
                        : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-track-pill"
                        transition={
                          reducedMotion
                            ? { duration: 0.1 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-hairline"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-3.5 w-3.5 ${
                        isActive ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'
                      }`}
                    />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Full-Width Precision Workbench Container ── */}
        <div className="mt-6 hairline-card overflow-hidden">
          {/* Workbench Top Chrome Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2.5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <DotMatrix state={dotState} size="sm" label={`CORE workbench state: ${dotState}`} />
              <span
                className={`truncate font-mono text-[11px] font-medium tracking-[0.04em] tabular-nums ${
                  dotState === 'alert'
                    ? 'text-[var(--alert)]'
                    : dotState === 'scanning' || dotState === 'success'
                    ? 'text-[var(--primary)]'
                    : 'text-[var(--fg-primary)]'
                }`}
              >
                {statusTelemetry}
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-[10.5px] text-[var(--muted-foreground)] tabular-nums">
              {activeTrack === 'studio' ? (
                <>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5">
                    <span>PRESET:</span>
                    <span className="text-[var(--fg-primary)]">{activeScenario.preset}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5">
                    <Clock className="h-3 w-3 text-[var(--primary)]" />
                    <span>
                      {liveResult
                        ? `${liveResult.elapsed_ms}ms`
                        : `${(activeScenario.elapsedMs / 1000).toFixed(1)}s`}
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5">
                    <span>JSON-RPC 2.0</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5 text-[var(--primary)]">
                    <span>{mcpInfo.tool_count || tools.length} TOOLS</span>
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Track Cross-Fade Body */}
          <AnimatePresence mode="wait" initial={false}>
            {activeTrack === 'studio' ? (
              <motion.div
                key="track-studio"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                {/* Track A Top Toolbar: Scenarios + Zero-Signup Photo Upload */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-2.5 sm:px-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {DEMO_SCENARIOS.map((sc) => {
                      const active = !liveResult && sc.id === scenarioId;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => handleSelectScenario(sc.id)}
                          className={`inline-flex h-8 items-center gap-1.5 rounded-[6px] border px-2.5 text-[12px] font-medium transition-colors ${
                            active
                              ? 'border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--fg-primary)]'
                              : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--border-hover)] hover:text-[var(--fg-primary)]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              active ? 'bg-[var(--primary)]' : 'bg-[var(--muted-foreground)]/40'
                            }`}
                          />
                          <span>{sc.shortLabel}</span>
                        </button>
                      );
                    })}

                    {liveResult && (
                      <button
                        type="button"
                        onClick={handleBackToDemos}
                        className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 text-[12px] font-medium text-[var(--fg-primary)] hover:border-[var(--border-hover)]"
                      >
                        <RotateCcw className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
                        <span>Back to Demo Scenarios</span>
                      </button>
                    )}
                  </div>

                  {/* Hidden File Input + Prominent Test Your Own Photo CTA */}
                  <div className="flex items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      aria-label="Upload photo for free CORE visual analysis"
                    />
                    <button
                      type="button"
                      disabled={isUploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[var(--primary)]/45 bg-[var(--primary)]/10 px-3 text-[12px] font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)]/15 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>
                        {isUploading ? 'Analyzing Photo...' : 'Test Your Own Photo (Free)'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Inline Upload Validation / Rate-Limit Error Banner */}
                {uploadError && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--alert)]/30 bg-[var(--alert)]/[0.07] px-4 py-2.5 text-[12.5px]">
                    <div className="flex items-start gap-2 text-[var(--fg-primary)]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--alert)]" />
                      <span>{uploadError.message}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {uploadError.showSignupCta && (
                        <a
                          href={LINKS.signup}
                          className="inline-flex h-7 items-center gap-1 rounded-[6px] bg-[var(--fg-primary)] px-2.5 text-[11.5px] font-medium text-[var(--bg-canvas)] hover:opacity-90"
                        >
                          <span>Start Free Account</span>
                          <ArrowRight className="h-3 w-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setUploadError(null)}
                        aria-label="Dismiss error"
                        className="rounded-[6px] p-1 text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* 12-Column Studio Body */}
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left 7 Cols: Skydive Spatial Canvas + Video Risk Timeline Scrubber */}
                  <div className="flex flex-col lg:col-span-7">
                    {/* Spatial Canvas Viewport (16:9) */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[#09090B] select-none">
                      {/* Zoomable Spatial Stage */}
                      <motion.div
                        animate={{ scale: zoom }}
                        transition={
                          reducedMotion
                            ? { duration: 0.08 }
                            : { type: 'spring', stiffness: 320, damping: 32 }
                        }
                        style={{ transformOrigin: zoomOrigin }}
                        className="relative flex h-full w-full items-center justify-center"
                      >
                        {uploadedPreviewUrl ? (
                          <div className="relative" style={uploadedStageStyle}>
                            <img
                              src={uploadedPreviewUrl}
                              alt="User uploaded frame analyzed by CORE"
                              onLoad={(e) => {
                                const img = e.currentTarget;
                                if (img.naturalWidth && img.naturalHeight) {
                                  setUploadedImageAspect(img.naturalWidth / img.naturalHeight);
                                }
                              }}
                              className="h-full w-full block object-contain"
                            />
                            {renderBoundingBoxes()}
                          </div>
                        ) : (
                          <div className="relative h-full w-full">
                            <ArchitecturalSceneSvg scenarioId={activeScenario.id} />
                            {renderSpatialRelations()}
                            {renderBoundingBoxes()}
                          </div>
                        )}
                      </motion.div>

                      {/* Laser Scanline Sweep (Live Upload & Demo Switch) */}
                      <AnimatePresence>
                        {(isUploading || isScanSweeping) && (
                          <motion.div
                            key="laser-scan"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                          >
                            {!reducedMotion ? (
                              <motion.div
                                initial={{ top: '-8%' }}
                                animate={{ top: '104%' }}
                                transition={{
                                  duration: isUploading ? 1.15 : 0.85,
                                  repeat: isUploading ? Infinity : 0,
                                  ease: 'linear',
                                }}
                                className="absolute left-0 right-0 h-10"
                              >
                                <div className="h-9 w-full bg-gradient-to-b from-transparent to-[#10B981]/20" />
                                <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#10B981] to-transparent" />
                              </motion.div>
                            ) : (
                              <div className="absolute inset-0 border-2 border-[#10B981]/60" />
                            )}

                            {/* HUD Scanning Pill */}
                            <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-[6px] border border-[#10B981]/45 bg-[#09090B]/90 px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-[0.04em] text-[#6EE7B7] backdrop-blur-md">
                              <DotMatrix state="scanning" size="sm" />
                              <span>ANALYZING FRAME · V2 OVIS</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Idle Top-Left Frame Badge (Hidden while scanning pill is active) */}
                      {!isUploading && !isScanSweeping && (
                        <div className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-[6px] border border-white/10 bg-[#09090B]/80 px-2 py-1 font-mono text-[10px] text-[#E4E4E7] backdrop-blur-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                          <span>
                            {liveResult
                              ? `LIVE UPLOAD · ${liveResult.objects.length} DETECTED`
                              : `${activeScenario.badge.toUpperCase()} · ${activeScenario.objects.length} KERNELS`}
                          </span>
                        </div>
                      )}

                      {/* Compact Canvas Layer & Skydive Zoom Toolbar Overlay */}
                      <div className="absolute right-3 top-3 z-20 flex flex-wrap items-center gap-1 rounded-[6px] border border-white/10 bg-[#09090B]/82 p-1 backdrop-blur-md">
                        <button
                          type="button"
                          aria-pressed={showBoxes}
                          onClick={() => setShowBoxes((v) => !v)}
                          className={`inline-flex h-6 items-center gap-1 rounded-[4px] px-1.5 font-mono text-[10px] transition-colors ${
                            showBoxes
                              ? 'bg-[#10B981]/20 text-[#6EE7B7]'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          <Box className="h-3 w-3" />
                          <span className="hidden sm:inline">Boxes</span>
                        </button>

                        <button
                          type="button"
                          aria-pressed={showRelations}
                          disabled={Boolean(liveResult)}
                          onClick={() => setShowRelations((v) => !v)}
                          className={`inline-flex h-6 items-center gap-1 rounded-[4px] px-1.5 font-mono text-[10px] transition-colors disabled:opacity-35 ${
                            showRelations && !liveResult
                              ? 'bg-[#10B981]/20 text-[#6EE7B7]'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          <GitBranch className="h-3 w-3" />
                          <span className="hidden sm:inline">Relations</span>
                        </button>

                        <button
                          type="button"
                          aria-pressed={showRiskReticles}
                          onClick={() => setShowRiskReticles((v) => !v)}
                          className={`inline-flex h-6 items-center gap-1 rounded-[4px] px-1.5 font-mono text-[10px] transition-colors ${
                            showRiskReticles
                              ? 'bg-[#F43F5E]/20 text-[#FDA4AF]'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          <Crosshair className="h-3 w-3" />
                          <span className="hidden sm:inline">Risk Reticles</span>
                        </button>

                        <span className="mx-0.5 h-3.5 w-px bg-white/15" />

                        {([1, 1.5, 2] as const).map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setZoom(level)}
                            className={`inline-flex h-6 items-center rounded-[4px] px-1.5 font-mono text-[10px] tabular-nums transition-colors ${
                              zoom === level
                                ? 'bg-white text-[#09090B] font-semibold'
                                : 'text-[#A1A1AA] hover:text-white'
                            }`}
                          >
                            {level}x
                          </button>
                        ))}
                      </div>

                      {/* Lock Indicator Bottom-Right */}
                      {lockedObjId && (
                        <button
                          type="button"
                          onClick={() => setLockedObjId(null)}
                          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-[6px] border border-white/15 bg-[#09090B]/88 px-2 py-1 font-mono text-[10px] text-[#E4E4E7] backdrop-blur-md hover:border-white/30"
                        >
                          <span>LOCKED · CLICK TO CLEAR</span>
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    {/* Below Canvas: Clickable Video Risk Timeline Scrubber OR Live Upload Telemetry Bar */}
                    {liveResult ? (
                      <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--surface)] p-3.5 sm:px-4">
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tabular-nums">
                          <span className="inline-flex items-center gap-1.5 text-[var(--primary)]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>LIVE PHOTO ANALYZED</span>
                          </span>
                          <span className="text-[var(--muted-foreground)]">
                            Latency:{' '}
                            <strong className="text-[var(--fg-primary)]">
                              {liveResult.elapsed_ms} ms
                            </strong>
                          </span>
                          {typeof liveResult.sandbox_remaining === 'number' && (
                            <span className="text-[var(--muted-foreground)]">
                              Free runs left:{' '}
                              <strong className="text-[var(--fg-primary)]">
                                {liveResult.sandbox_remaining}/hr
                              </strong>
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={handleBackToDemos}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--primary)] hover:underline"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Back to Demo Scenarios</span>
                        </button>
                      </div>
                    ) : (
                      <div className="bg-[var(--surface)] p-3.5 sm:px-4 sm:py-3.5">
                        {/* Timeline Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Activity className="h-3.5 w-3.5 text-[var(--primary)]" />
                            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                              Video Risk Timeline (0s → {maxTimelineSec}s)
                            </span>
                          </div>

                          {/* Active Timestamp + Event Pill */}
                          <div className="flex items-center gap-2">
                            {activeTimelinePoint ? (
                              <>
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${
                                    activeTimelinePoint.risk >= 60
                                      ? 'border-[var(--alert)]/40 bg-[var(--alert)]/10 text-[var(--alert)]'
                                      : 'border-[var(--primary)]/40 bg-[var(--primary)]/10 text-[var(--primary)]'
                                  }`}
                                >
                                  <span>{activeTimelinePoint.timeLabel}</span>
                                  <span>·</span>
                                  <span>{activeTimelinePoint.event}</span>
                                  <span>({activeTimelinePoint.risk}%)</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setSelectedTimelineIdx(null)}
                                  className="font-mono text-[10px] text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]"
                                >
                                  Reset
                                </button>
                              </>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)] tabular-nums">
                                <span className="h-1.5 w-1.5 rounded-full bg-[var(--alert)]" />
                                <span>
                                  Peak {peakTimelinePoint.timeLabel} · {peakTimelinePoint.risk}% risk
                                </span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Interactive Vertical Risk Bars & Scrubber Playhead */}
                        <div className="mt-3 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2.5 pt-3 pb-2">
                          <div
                            className="grid items-end gap-1.5"
                            style={{
                              gridTemplateColumns: `repeat(${activeScenario.timeline.length}, minmax(0, 1fr))`,
                            }}
                          >
                            {activeScenario.timeline.map((pt, idx) => {
                              const isSelected = selectedTimelineIdx === idx;
                              const isSpike = pt.risk >= 60;
                              const barHeightPx = Math.max(8, Math.round((pt.risk / 100) * 44));

                              return (
                                <button
                                  key={pt.timeLabel}
                                  type="button"
                                  onClick={() => {
                                    setLockedObjId(null);
                                    setSelectedTimelineIdx((curr) => (curr === idx ? null : idx));
                                  }}
                                  title={`${pt.timeLabel} — ${pt.event || 'Frame'} (Risk ${pt.risk}%)`}
                                  className={`group/bar relative flex flex-col items-center rounded-[6px] px-1 pt-1 pb-1 transition-colors ${
                                    isSelected
                                      ? 'bg-[var(--surface-hover)] ring-1 ring-[var(--border-hover)]'
                                      : 'hover:bg-[var(--surface-hover)]/60'
                                  }`}
                                >
                                  {/* Playhead Cap */}
                                  <span
                                    className={`mb-1 h-1.5 w-1.5 rounded-full transition-opacity ${
                                      isSelected
                                        ? isSpike
                                          ? 'bg-[var(--alert)] opacity-100'
                                          : 'bg-[var(--primary)] opacity-100'
                                        : 'opacity-0 group-hover/bar:opacity-60 bg-[var(--muted-foreground)]'
                                    }`}
                                  />
                                  {/* Bar Track */}
                                  <div className="flex h-[46px] w-full items-end justify-center">
                                    <div
                                      style={{ height: `${barHeightPx}px` }}
                                      className={`w-full max-w-[34px] rounded-t-[3px] transition-all ${
                                        isSpike
                                          ? isSelected
                                            ? 'bg-[var(--alert)]'
                                            : 'bg-[var(--alert)]/75 group-hover/bar:bg-[var(--alert)]'
                                          : isSelected
                                          ? 'bg-[var(--primary)]'
                                          : 'bg-[var(--primary)]/50 group-hover/bar:bg-[var(--primary)]/85'
                                      }`}
                                    />
                                  </div>
                                  {/* Timestamp */}
                                  <span
                                    className={`mt-1.5 font-mono text-[10px] tabular-nums ${
                                      isSelected
                                        ? 'font-semibold text-[var(--fg-primary)]'
                                        : 'text-[var(--muted-foreground)]'
                                    }`}
                                  >
                                    {pt.timeLabel}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Quick Clickable Key Event Pills */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          {notableTimelineEvents.map(({ idx, point }) => {
                            const isSelected = selectedTimelineIdx === idx;
                            const isSpike = point.risk >= 60;
                            return (
                              <button
                                key={point.timeLabel}
                                type="button"
                                onClick={() => {
                                  setLockedObjId(null);
                                  setSelectedTimelineIdx((curr) => (curr === idx ? null : idx));
                                }}
                                className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 font-mono text-[10.5px] tabular-nums transition-colors ${
                                  isSelected
                                    ? isSpike
                                      ? 'border-[var(--alert)]/50 bg-[var(--alert)]/10 text-[var(--alert)]'
                                      : 'border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--primary)]'
                                    : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--muted-foreground)] hover:border-[var(--border-hover)] hover:text-[var(--fg-primary)]'
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    isSpike ? 'bg-[var(--alert)]' : 'bg-[var(--primary)]'
                                  }`}
                                />
                                <span className="font-semibold">{point.timeLabel}</span>
                                <span>{point.event}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right 5 Cols: Structured Inspector */}
                  <div className="flex flex-col border-t border-[var(--border-hairline)] lg:col-span-5 lg:border-l lg:border-t-0">
                    {/* Inspector 4-Tab Bar */}
                    <div
                      role="tablist"
                      aria-label="Audit Inspector"
                      className="flex items-center gap-1 border-b border-[var(--border-hairline)] bg-[var(--surface)] px-3 pt-2"
                    >
                      {(
                        [
                          { id: 'summary' as const, label: 'Summary' },
                          { id: 'objects' as const, label: 'Objects', count: activeObjects.length },
                          { id: 'odin' as const, label: 'ODIN Q&A' },
                          { id: 'api' as const, label: 'API / MCP' },
                        ] as const
                      ).map((tab) => {
                        const active = inspectorTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setInspectorTab(tab.id)}
                            className={`relative inline-flex items-center gap-1.5 border-b-2 px-2.5 pb-2 pt-1 text-[12px] font-medium transition-colors ${
                              active
                                ? 'border-[var(--primary)] text-[var(--fg-primary)]'
                                : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
                            }`}
                          >
                            <span>{tab.label}</span>
                            {'count' in tab && (
                              <span className="rounded-[4px] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-[var(--muted-foreground)]">
                                {tab.count}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Inspector Body */}
                    <div className="flex-1 overflow-y-auto p-4 lg:max-h-[485px]">
                      {/* TAB 1: SUMMARY */}
                      {inspectorTab === 'summary' && (
                        <div className="space-y-3.5">
                          {/* Scorecard Block */}
                          <div className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                                  Audit Scorecard
                                </div>
                                <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                                  <span className="text-[28px] font-semibold leading-none tracking-[-0.03em] text-[var(--fg-primary)]">
                                    {activeScorecard.score}
                                  </span>
                                  <span className="font-mono text-[12px] text-[var(--muted-foreground)]">
                                    / 100
                                  </span>
                                  <span className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--fg-primary)]">
                                    Grade {activeScorecard.grade}
                                  </span>
                                </div>
                              </div>

                              <span
                                className={`inline-flex items-center rounded-[6px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${
                                  activeScorecard.risk_level === 'high' ||
                                  activeScorecard.risk_level === 'critical'
                                    ? 'border-[var(--alert)]/40 bg-[var(--alert)]/10 text-[var(--alert)]'
                                    : activeScorecard.risk_level === 'elevated'
                                    ? 'border-[var(--warning)]/40 bg-[var(--warning)]/10 text-[var(--warning)]'
                                    : 'border-[var(--primary)]/40 bg-[var(--primary)]/10 text-[var(--primary)]'
                                }`}
                              >
                                {activeScorecard.risk_level} risk
                              </span>
                            </div>

                            <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                              {liveResult ? (
                                <>
                                  <span>Uploaded frame</span>
                                  <span>·</span>
                                  <span>{liveResult.elapsed_ms}ms analysis</span>
                                  {typeof liveResult.sandbox_remaining === 'number' && (
                                    <>
                                      <span>·</span>
                                      <span>{liveResult.sandbox_remaining} free runs left</span>
                                    </>
                                  )}
                                </>
                              ) : (
                                <span>{activeScenario.clipMeta}</span>
                              )}
                            </div>
                          </div>

                          {/* Alert Strip */}
                          {(!liveResult ||
                            activeObjects.some((o) => (o.cascade_risk ?? 0) >= 0.6)) && (
                            <div className="flex items-start gap-2 rounded-[8px] border border-[var(--alert)]/35 bg-[var(--alert)]/[0.07] px-3 py-2.5 text-[12px] leading-[1.45]">
                              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--alert)]" />
                              <span className="text-[var(--fg-primary)]">
                                {liveResult
                                  ? `High-risk object flagged in uploaded frame (${
                                      activeObjects.filter((o) => (o.cascade_risk ?? 0) >= 0.6)
                                        .length
                                    } reticle alert).`
                                  : activeScenario.alertText}
                              </span>
                            </div>
                          )}

                          {/* Grounded Scene Description */}
                          <div>
                            <div className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                              Grounded Scene State
                            </div>
                            <p className="mt-1.5 text-[13px] leading-[1.58] text-[var(--muted-foreground)]">
                              {liveResult
                                ? liveResult.scene_description
                                : activeScenario.sceneDescription}
                            </p>
                          </div>

                          {/* Action Items */}
                          <div>
                            <div className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                              Action Items
                            </div>
                            <ul className="mt-1.5 space-y-1.5">
                              {activeScorecard.action_items.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 py-2 text-[12px] leading-[1.45] text-[var(--fg-primary)]"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* TAB 2: OBJECTS (Bidirectional Linked ObjectKernels) */}
                      {inspectorTab === 'objects' && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
                            <span>Hover or click a kernel to lock reticle on canvas</span>
                            <span className="font-mono tabular-nums">
                              {activeObjects.length} tracked
                            </span>
                          </div>

                          {activeObjects.length === 0 ? (
                            <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-4 text-center text-[12.5px] text-[var(--muted-foreground)]">
                              No salient objects returned for this frame.
                            </div>
                          ) : (
                            activeObjects.map((obj, idx) => {
                              const riskPct = Math.round((obj.cascade_risk ?? 0) * 100);
                              const isHighRisk = riskPct >= 60;
                              const isFocused = primaryFocusId === obj.id;
                              const isLocked = lockedObjId === obj.id;

                              return (
                                <button
                                  key={obj.id || idx}
                                  type="button"
                                  onMouseEnter={() => setHoveredObjId(obj.id)}
                                  onMouseLeave={() =>
                                    setHoveredObjId((curr) => (curr === obj.id ? null : curr))
                                  }
                                  onClick={() =>
                                    setLockedObjId((curr) => (curr === obj.id ? null : obj.id))
                                  }
                                  className={`w-full rounded-[8px] border p-3 text-left transition-all ${
                                    isFocused
                                      ? isHighRisk
                                        ? 'border-[var(--alert)]/60 bg-[var(--alert)]/[0.06]'
                                        : 'border-[var(--primary)]/60 bg-[var(--primary)]/[0.06]'
                                      : 'border-[var(--border-hairline)] bg-[var(--surface)] hover:border-[var(--border-hover)]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="flex min-w-0 items-center gap-1.5">
                                      <span className="shrink-0 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted-foreground)]">
                                        {obj.track_id || `KRN-${101 + idx}`}
                                      </span>
                                      <span className="truncate text-[12.5px] font-medium text-[var(--fg-primary)]">
                                        {obj.label}
                                      </span>
                                    </div>
                                    {isLocked && (
                                      <span className="shrink-0 rounded-[4px] bg-[var(--fg-primary)] px-1.5 py-0.5 font-mono text-[9px] uppercase text-[var(--bg-canvas)]">
                                        Locked
                                      </span>
                                    )}
                                  </div>

                                  <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[10.5px] tabular-nums">
                                    <span className="text-[var(--muted-foreground)]">
                                      CONF{' '}
                                      <strong className="text-[var(--fg-primary)]">
                                        {Math.round(obj.confidence * 100)}%
                                      </strong>
                                    </span>
                                    {typeof obj.persistence === 'number' && (
                                      <span className="text-[var(--muted-foreground)]">
                                        PERSIST{' '}
                                        <strong className="text-[var(--fg-primary)]">
                                          {Math.round(obj.persistence * 100)}%
                                        </strong>
                                      </span>
                                    )}
                                    <span
                                      className={
                                        isHighRisk
                                          ? 'font-semibold text-[var(--alert)]'
                                          : 'text-[var(--primary)]'
                                      }
                                    >
                                      RISK {riskPct}%
                                    </span>
                                  </div>

                                  {/* Risk Meter Hairline */}
                                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[var(--surface-elevated)]">
                                    <div
                                      style={{ width: `${Math.max(4, riskPct)}%` }}
                                      className={`h-full rounded-full ${
                                        isHighRisk ? 'bg-[var(--alert)]' : 'bg-[var(--primary)]'
                                      }`}
                                    />
                                  </div>

                                  {obj.note && (
                                    <p className="mt-2 text-[11.5px] leading-[1.45] text-[var(--muted-foreground)]">
                                      {obj.note}
                                    </p>
                                  )}
                                </button>
                              );
                            })
                          )}
                        </div>
                      )}

                      {/* TAB 3: ODIN Q&A */}
                      {inspectorTab === 'odin' && (
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                              ODIN Visual Memory Q&amp;A
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--primary)]/35 bg-[var(--primary)]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--primary)]">
                              <Mic className="h-3 w-3" />
                              <span>Voice-First Steering</span>
                            </span>
                          </div>

                          {/* Primary Q&A Pair */}
                          <div className="space-y-2.5">
                            <div className="ml-6 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-3 py-2 text-[12.5px] text-[var(--fg-primary)]">
                              {liveResult
                                ? `Summarize key objects and safety flags in this uploaded ${activeScenario.shortLabel} photo.`
                                : activeScenario.odinQuestion}
                            </div>

                            <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3">
                              <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] text-[var(--primary)]">
                                <DotMatrix state="idle" size="sm" />
                                <span>ODIN · GROUNDED KERNELPOOL</span>
                              </div>
                              <p className="text-[12.5px] leading-[1.55] text-[var(--fg-primary)]">
                                {liveResult
                                  ? liveResult.scene_description
                                  : activeScenario.odinAnswer}
                              </p>
                            </div>

                            {/* Appended Interactive Follow-Ups */}
                            {odinMessages.map((msg, i) => (
                              <React.Fragment key={i}>
                                <div className="ml-6 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-3 py-2 text-[12.5px] text-[var(--fg-primary)]">
                                  {msg.q}
                                </div>
                                <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3">
                                  <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] text-[var(--primary)]">
                                    <DotMatrix state="idle" size="sm" />
                                    <span>ODIN · VERIFIED</span>
                                  </div>
                                  <p className="text-[12.5px] leading-[1.55] text-[var(--fg-primary)]">
                                    {msg.a}
                                  </p>
                                </div>
                              </React.Fragment>
                            ))}

                            {odinThinking && (
                              <div className="flex items-center gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                                <DotMatrix state="thinking" size="sm" />
                                <span>Querying isolated KernelPool memory...</span>
                              </div>
                            )}
                          </div>

                          {/* Interactive Follow-Up Prompts */}
                          <div className="space-y-1.5 pt-1">
                            <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                              Ask Follow-Up
                            </div>
                            {[
                              ...activeScenario.odinFollowUps,
                              {
                                q: 'Can ODIN trigger a Slack alert next time this happens?',
                                a: 'Yes — attach an Autonomous Watch Rule to this preset. CORE signs every webhook payload with HMAC-SHA256 (X-CORE-Signature) for Slack, Zapier, Make, or n8n.',
                              },
                            ].map((item, idx) => {
                              const alreadyAsked = odinMessages.some((m) => m.q === item.q);
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  disabled={alreadyAsked || odinThinking}
                                  onClick={() => handleAskOdinFollowUp(item)}
                                  className="flex w-full items-center justify-between gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-left text-[12px] text-[var(--fg-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] disabled:opacity-45"
                                >
                                  <span>{item.q}</span>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                                </button>
                              );
                            })}
                          </div>

                          <div className="pt-1">
                            <a
                              href={LINKS.chat}
                              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--primary)] hover:underline"
                            >
                              <span>Launch Full ODIN Voice &amp; Chat Console</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      )}

                      {/* TAB 4: COMPACT API / MCP PREVIEW */}
                      {inspectorTab === 'api' && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                              {liveResult ? 'Live Sandbox Endpoint' : 'POST /api/predict/video & MCP'}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(scenarioApiSnippet, 'inspector-api')}
                              className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] px-2 py-1 font-mono text-[10.5px] text-[var(--fg-primary)] hover:border-[var(--border-hover)]"
                            >
                              {copiedId === 'inspector-api' ? (
                                <>
                                  <Check className="h-3 w-3 text-[var(--primary)]" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[#0B0C0F] p-3">
                            <CodeBlock code={scenarioApiSnippet} language="bash" />
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveTrack('developer')}
                            className="flex w-full items-center justify-between rounded-[8px] border border-[var(--primary)]/35 bg-[var(--primary)]/10 px-3 py-2 text-[12px] font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)]/15"
                          >
                            <span>Open Full 6-Tool MCP &amp; BYOK Workbench</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Inspector Footer CTAs */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
                      <button
                        type="button"
                        onClick={() => setPdfModalOpen(true)}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 text-[12.5px] font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]"
                      >
                        <FileText className="h-3.5 w-3.5 text-[var(--primary)]" />
                        <span>Preview Sample PDF</span>
                      </button>

                      <a
                        href={LINKS.studio}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--fg-primary)] px-3 text-[12.5px] font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                      >
                        <span>Launch Full Studio</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* ── TRACK B: DEVELOPER API & MCP WORKBENCH ── */
              <motion.div
                key="track-developer"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left 5 Cols: Protocol Strip + 6 MCP Tools + Interactive BYOK Vault Pills */}
                <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] p-4 sm:p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
                  {/* Protocol Strip */}
                  <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-semibold text-[var(--primary)]">
                        JSON-RPC 2.0 · {mcpInfo.protocolVersion}
                      </span>
                      <span className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-1.5 py-0.5 font-mono text-[9.5px] text-[var(--muted-foreground)]">
                        {mcpInfo.transport}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[var(--fg-primary)]">
                      {mcpInfo.name} v{mcpInfo.version}{' '}
                      <span className="text-[var(--muted-foreground)]">· POST {mcpInfo.endpoint}</span>
                    </div>
                  </div>

                  {/* Clickable 6 MCP Tools List */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                        Native MCP Tools ({tools.length})
                      </span>
                      <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                        Click to inspect payload
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {tools.map((tool) => {
                        const selected = selectedToolName === tool.name;
                        return (
                          <button
                            key={tool.name}
                            type="button"
                            onClick={() => {
                              setSelectedToolName(tool.name);
                              setDevCodeTab('mcp-call');
                            }}
                            className={`w-full rounded-[8px] border px-3 py-2 text-left transition-colors ${
                              selected
                                ? 'border-[var(--primary)]/50 bg-[var(--primary)]/[0.08]'
                                : 'border-[var(--border-hairline)] bg-[var(--surface)] hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11.5px] font-semibold text-[var(--fg-primary)]">
                                {tool.name}
                              </span>
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  selected ? 'bg-[var(--primary)]' : 'bg-[var(--border-hover)]'
                                }`}
                              />
                            </div>
                            <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-[1.4] text-[var(--muted-foreground)]">
                              {tool.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive BYOK Provider Selector + Fernet Vault Indicator */}
                  <div className="mt-auto rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                        <Lock className="h-3 w-3 text-[var(--primary)]" />
                        <span>Fernet-Encrypted BYOK Vault</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--primary)]">
                        <ShieldCheck className="h-3 w-3" />
                        <span>AES-128 + HMAC</span>
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {BYOK_PROVIDERS.map((prov) => {
                        const active = byokProvider === prov.id;
                        return (
                          <button
                            key={prov.id}
                            type="button"
                            onClick={() => setByokProvider(prov.id)}
                            className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                              active
                                ? 'border-[var(--primary)]/50 bg-[var(--surface-card)] text-[var(--fg-primary)] shadow-hairline'
                                : 'border-[var(--border-hairline)] bg-transparent text-[var(--muted-foreground)] hover:border-[var(--border-hover)] hover:text-[var(--fg-primary)]'
                            }`}
                          >
                            <span>{prov.label}</span>
                            <span
                              className={`rounded-[4px] px-1 py-0.5 font-mono text-[9px] uppercase ${
                                prov.id === 'gemini'
                                  ? 'bg-[var(--primary)]/15 text-[var(--primary)]'
                                  : 'bg-[var(--surface-elevated)] text-[var(--muted-foreground)]'
                              }`}
                            >
                              {prov.badge}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-2 text-[11.5px] leading-[1.45] text-[var(--muted-foreground)]">
                      {activeByok.vaultNote}
                    </p>
                  </div>
                </div>

                {/* Right 7 Cols: Sub-Tabs + Syntax-Highlighted Payloads + Get API Key Footer */}
                <div className="flex flex-col lg:col-span-7">
                  {/* Sub-Tab Bar + Copy Button */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2">
                    <div
                      role="tablist"
                      aria-label="Developer Code Examples"
                      className="flex flex-wrap items-center gap-1"
                    >
                      {(
                        [
                          { id: 'mcp-call' as const, label: 'MCP Tool Call' },
                          { id: 'mcp-config' as const, label: 'Claude / Cursor Config' },
                          { id: 'python' as const, label: 'Python Agent SDK' },
                          { id: 'curl' as const, label: 'cURL Video Audit' },
                        ] as const
                      ).map((tab) => {
                        const active = devCodeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setDevCodeTab(tab.id)}
                            className={`rounded-[6px] px-2.5 py-1 text-[12px] font-medium transition-colors ${
                              active
                                ? 'border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--fg-primary)] shadow-hairline'
                                : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(activeDevPayloadText, `dev-${devCodeTab}`)}
                      className="inline-flex h-7 items-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2.5 font-mono text-[11px] font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--border-hover)]"
                    >
                      {copiedId === `dev-${devCodeTab}` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--primary)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Code Viewer Surface */}
                  <div className="flex-1 bg-[#0B0C0F] p-4 sm:p-5">
                    {devCodeTab === 'mcp-call' ? (
                      <div className="space-y-4">
                        {/* Request Block */}
                        <div>
                          <div className="mb-2 flex items-center justify-between font-mono text-[10.5px]">
                            <span className="inline-flex items-center gap-2 text-[#A1A1AA]">
                              <span className="rounded-[4px] bg-[#10B981]/15 px-1.5 py-0.5 text-[#34D399]">
                                POST
                              </span>
                              <span>{mcpInfo.endpoint}</span>
                              <span className="text-[#52525B]">·</span>
                              <span className="text-[#FAFAFA]">{selectedToolName}</span>
                            </span>
                            <span className="text-[#71717A]">{activeByok.headerHint}</span>
                          </div>
                          <div className="rounded-[8px] border border-white/[0.08] bg-[#09090B] p-3.5">
                            <CodeBlock
                              code={JSON.stringify(activeToolExample.request, null, 2)}
                              language="json"
                            />
                          </div>
                        </div>

                        {/* Response Block */}
                        <div>
                          <div className="mb-2 flex items-center justify-between font-mono text-[10.5px]">
                            <span className="inline-flex items-center gap-2 text-[#A1A1AA]">
                              <span className="rounded-[4px] bg-[#10B981]/15 px-1.5 py-0.5 text-[#34D399]">
                                200 OK
                              </span>
                              <span>JSON-RPC 2.0 Response</span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(
                                  JSON.stringify(activeToolExample.response, null, 2),
                                  'dev-mcp-response'
                                )
                              }
                              className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-white"
                            >
                              {copiedId === 'dev-mcp-response' ? (
                                <>
                                  <Check className="h-3 w-3 text-[#34D399]" />
                                  <span>Copied JSON</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Copy response</span>
                                </>
                              )}
                            </button>
                          </div>
                          <div className="max-h-[260px] overflow-y-auto rounded-[8px] border border-white/[0.08] bg-[#09090B] p-3.5">
                            <CodeBlock
                              code={(() => {
                                const resp = activeToolExample.response as {
                                  result?: { content?: Array<{ type?: string; text?: string }> };
                                };
                                const rawText = resp.result?.content?.[0]?.text;
                                if (typeof rawText === 'string') {
                                  try {
                                    const parsed = JSON.parse(rawText) as unknown;
                                    return JSON.stringify(
                                      {
                                        ...activeToolExample.response,
                                        result: { content: parsed },
                                      },
                                      null,
                                      2
                                    );
                                  } catch {
                                    return JSON.stringify(activeToolExample.response, null, 2);
                                  }
                                }
                                return JSON.stringify(activeToolExample.response, null, 2);
                              })()}
                              language="json"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[#A1A1AA]">
                          <span>
                            {devCodeTab === 'mcp-config'
                              ? 'claude_desktop_config.json / .cursor/mcp.json'
                              : devCodeTab === 'python'
                              ? 'core_visual_agent.py — Persistent Memory & Async Video'
                              : 'Terminal — 12s Async Video Tracking Pipeline'}
                          </span>
                          <span className="text-[#34D399]">{activeByok.label}</span>
                        </div>

                        <div className="rounded-[8px] border border-white/[0.08] bg-[#09090B] p-4">
                          <CodeBlock
                            code={activeDevPayloadText}
                            language={
                              devCodeTab === 'mcp-config'
                                ? 'json'
                                : devCodeTab === 'python'
                                ? 'python'
                                : 'bash'
                            }
                          />
                        </div>

                        {devCodeTab === 'curl' && (
                          <div className="rounded-[8px] border border-white/[0.08] bg-[#09090B] px-3.5 py-2.5 font-mono text-[11px] text-[#A1A1AA]">
                            <span className="text-[#34D399]">HMAC Webhooks:</span> Autonomous Watch
                            Rules POST signed alerts with{' '}
                            <span className="text-[#FAFAFA]">X-CORE-Signature: sha256=...</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Track B Footer Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-3">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--muted-foreground)]">
                      <KeyRound className="h-3.5 w-3.5 text-[var(--primary)]" />
                      <span className="truncate">{mcpInfo.auth_header}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={LINKS.docs}
                        className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 text-[12.5px] font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--border-hover)]"
                      >
                        <span>API Docs</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={LINKS.developers}
                        className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-[var(--fg-primary)] px-3.5 text-[12.5px] font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                      >
                        <span>Get API Key</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Executive PDF Preview Modal */}
      <SamplePdfModal
        open={pdfModalOpen}
        onClose={() => setPdfModalOpen(false)}
        scenario={activeScenario}
        liveResult={liveResult}
        uploadedPreviewUrl={uploadedPreviewUrl}
        reducedMotion={reducedMotion}
      />
    </section>
  );
};
