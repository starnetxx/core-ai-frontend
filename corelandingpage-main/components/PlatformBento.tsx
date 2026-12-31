import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Command,
  FileCheck2,
  KeyRound,
  Lock,
  Mic,
  Network,
  Radar,
  Terminal,
  Webhook,
  ZoomIn,
} from 'lucide-react';
import { DEFAULT_MCP_INFO, LINKS } from '../lib/coreConfig';
import { DotMatrix } from './DotMatrix';

/* ── Reusable Cursor-Tracked Emerald Spotlight Card ───────────────────────── */
interface SpotlightBentoCardProps {
  children: React.ReactNode;
  className?: string;
}

const SpotlightBentoCard: React.FC<SpotlightBentoCardProps> = ({
  children,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.14), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 shadow-[var(--hairline-shadow)] transition-all duration-200 hover:border-[var(--border-hover)] hover:shadow-[var(--hairline-shadow-hover)] ${className}`}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[10px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBg }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

/* ── Card 1 Micro-Widget: Kalman Trajectory & Boltzmann Persistence Sparkline ── */
const CORE_OVIS_PATH =
  'M 10 30 C 42 29, 64 31, 96 32 C 128 33, 152 38, 186 40 C 216 41, 240 32, 276 29 C 304 27, 326 28, 350 27';
const CORE_OVIS_AREA = `${CORE_OVIS_PATH} L 350 112 L 10 112 Z`;

const RAW_VLM_PATH =
  'M 10 36 L 34 54 L 58 26 L 82 68 L 106 44 L 130 88 L 154 98 L 178 96 L 202 82 L 226 38 L 250 74 L 274 34 L 298 66 L 322 48 L 350 78';
const RAW_VLM_AREA = `${RAW_VLM_PATH} L 350 112 L 10 112 Z`;

const TrackingSparklineWidget: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<'ovis' | 'raw'>('ovis');
  const [zoom, setZoom] = useState<'1x' | '2x'>('1x');

  const isOvis = mode === 'ovis';
  const accentStroke = isOvis ? '#10B981' : '#F43F5E';

  return (
    <div className="mt-5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
      {/* Control strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Tracking telemetry mode"
          className="inline-flex items-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isOvis}
            onClick={() => setMode('ovis')}
            className={`relative rounded-[5px] px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              isOvis
                ? 'bg-[#10B981]/15 text-[var(--primary)]'
                : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
            }`}
          >
            CORE V2 OVIS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isOvis}
            onClick={() => setMode('raw')}
            className={`relative rounded-[5px] px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              !isOvis
                ? 'bg-[#F43F5E]/15 text-[var(--alert)]'
                : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
            }`}
          >
            Raw VLM
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => (z === '1x' ? '2x' : '1x'))}
            aria-label={`Toggle Skydive canvas zoom, currently ${zoom}`}
            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-1 font-mono tabular-nums text-[10px] text-[var(--muted-foreground)] hover:border-[var(--border-hover)] hover:text-[var(--fg-primary)] transition-colors"
          >
            <ZoomIn className="h-3 w-3 text-[var(--primary)]" />
            <span>{zoom}</span>
          </button>
          <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-1 font-mono text-[10px] text-[var(--muted-foreground)]">
            <Mic className="h-3 w-3 text-[var(--primary)]" />
            <span>ODIN Voice</span>
          </span>
        </div>
      </div>

      {/* SVG Kalman trajectory & Boltzmann decay chart */}
      <div className="relative mt-3 overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 pt-2 pb-1">
        <div className="flex items-center justify-between px-1.5 pb-1 font-mono text-[10px] text-[var(--muted-foreground)]">
          <span>
            {isOvis
              ? 'Boltzmann Persistence Curve · KRN-209'
              : 'Uncalibrated Frame Detections · Jitter'}
          </span>
          <span
            className={`tabular-nums font-medium ${
              isOvis ? 'text-[var(--primary)]' : 'text-[var(--alert)]'
            }`}
          >
            {isOvis ? '94.2% persist' : '41.8% persist'}
          </span>
        </div>

        <svg
          viewBox="0 0 360 116"
          className="h-[112px] w-full overflow-visible"
          role="img"
          aria-label={
            isOvis
              ? 'CORE V2 OVIS smoothed Kalman trajectory holding 94.2 percent persistence through occlusion'
              : 'Raw VLM noisy jitter trajectory dropping to 41.8 percent persistence during occlusion'
          }
        >
          <defs>
            <linearGradient id="coreOvisFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="rawVlmFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal reference hairlines */}
          {[24, 54, 84].map((y) => (
            <line
              key={y}
              x1="10"
              y1={y}
              x2="350"
              y2={y}
              stroke="var(--border-hairline)"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
          ))}

          {/* Occlusion window highlight (t=00:09–00:12) */}
          <rect
            x="128"
            y="8"
            width="78"
            height="100"
            rx="4"
            fill={isOvis ? 'rgba(16, 185, 129, 0.06)' : 'rgba(244, 63, 94, 0.08)'}
            stroke={isOvis ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.35)'}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <text
            x="167"
            y="20"
            textAnchor="middle"
            className="fill-[var(--muted-foreground)] font-mono text-[8px]"
          >
            {isOvis ? 'OCCLUSION HELD' : 'TRACK DROPPED'}
          </text>

          {/* Zoom transformation group */}
          <g
            style={{
              transform: zoom === '2x' ? 'scale(1.12) translate(-18px, -6px)' : 'none',
              transformOrigin: '180px 58px',
              transition: prefersReducedMotion ? 'none' : 'transform 220ms ease',
            }}
          >
            {/* Ghost reference curve of opposite mode */}
            <path
              d={isOvis ? RAW_VLM_PATH : CORE_OVIS_PATH}
              fill="none"
              stroke="var(--muted-foreground)"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Area fill */}
            <motion.path
              key={`area-${mode}`}
              d={isOvis ? CORE_OVIS_AREA : RAW_VLM_AREA}
              fill={isOvis ? 'url(#coreOvisFill)' : 'url(#rawVlmFill)'}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            />

            {/* Main signal curve */}
            <motion.path
              key={`line-${mode}`}
              d={isOvis ? CORE_OVIS_PATH : RAW_VLM_PATH}
              fill="none"
              stroke={accentStroke}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? false : { pathLength: 0.25, opacity: 0.5 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            />

            {/* Key sample points */}
            {(isOvis
              ? [
                  { x: 96, y: 32 },
                  { x: 167, y: 39 },
                  { x: 276, y: 29 },
                  { x: 350, y: 27 },
                ]
              : [
                  { x: 82, y: 68 },
                  { x: 154, y: 98 },
                  { x: 250, y: 74 },
                  { x: 350, y: 78 },
                ]
            ).map((pt, i) => (
              <g key={`${mode}-${i}`}>
                {i === 3 && !prefersReducedMotion && (
                  <motion.circle
                    cx={pt.x}
                    cy={pt.y}
                    r={3.5}
                    fill="none"
                    stroke={accentStroke}
                    strokeWidth="1.25"
                    animate={{ r: [3.5, 7.5, 3.5], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={i === 3 ? 3.5 : 2.5}
                  fill={accentStroke}
                  stroke="var(--surface-card)"
                  strokeWidth="1.5"
                />
              </g>
            ))}
          </g>

          {/* Time axis labels */}
          <text x="10" y="112" className="fill-[var(--muted-foreground)] font-mono text-[8px]">
            00:00
          </text>
          <text x="167" y="112" textAnchor="middle" className="fill-[var(--muted-foreground)] font-mono text-[8px]">
            00:11
          </text>
          <text x="350" y="112" textAnchor="end" className="fill-[var(--muted-foreground)] font-mono text-[8px]">
            00:24
          </text>
        </svg>
      </div>

      {/* Telemetry readout + Watch with Agent CTA */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-hairline)]">
        <div className="flex items-center gap-3 font-mono tabular-nums text-[11px]">
          <span className="text-[var(--muted-foreground)]">
            Jitter:{' '}
            <strong className={isOvis ? 'text-[var(--fg-primary)]' : 'text-[var(--alert)]'}>
              {isOvis ? '±1.1px' : '±28.4px'}
            </strong>
          </span>
          <span className="text-[var(--muted-foreground)]">
            ID Swaps:{' '}
            <strong className={isOvis ? 'text-[var(--primary)]' : 'text-[var(--alert)]'}>
              {isOvis ? '0' : '4'}
            </strong>
          </span>
        </div>

        <a
          href={LINKS.studio}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--primary)] hover:bg-[#10B981]/20 transition-colors"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
          <span>Watch with Agent</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
};

/* ── Card 2 Micro-Widget: Interactive Scene Graph & KernelPool Telemetry ── */
type MemoryFilter = 'all' | 'high_risk' | 'high_conf';

interface GraphNode {
  id: string;
  kernelId: string;
  label: string;
  x: number;
  y: number;
  persistence: number; // %
  cascadeRisk: number; // %
  confidence: number; // %
  cropMeta: string;
}

interface GraphEdge {
  from: string;
  to: string;
  relation: string;
  highRisk?: boolean;
}

const SCENE_NODES: GraphNode[] = [
  {
    id: 'forklift',
    kernelId: 'KRN-104',
    label: 'Forklift',
    x: 68,
    y: 44,
    persistence: 96.4,
    cascadeRisk: 68.0,
    confidence: 97.0,
    cropMeta: '142×96px crop · Bay 4',
  },
  {
    id: 'worker',
    kernelId: 'KRN-209',
    label: 'Worker #209',
    x: 204,
    y: 38,
    persistence: 86.2,
    cascadeRisk: 74.0,
    confidence: 94.0,
    cropMeta: '64×138px crop · No Hard Hat',
  },
  {
    id: 'pallet',
    kernelId: 'KRN-318',
    label: 'Bay 4 Pallet',
    x: 112,
    y: 110,
    persistence: 98.1,
    cascadeRisk: 22.0,
    confidence: 92.0,
    cropMeta: '110×78px crop · Rack A',
  },
  {
    id: 'cone',
    kernelId: 'KRN-324',
    label: 'Safety Cone',
    x: 294,
    y: 106,
    persistence: 91.0,
    cascadeRisk: 14.0,
    confidence: 81.0,
    cropMeta: '42×66px crop · East Line',
  },
];

const SCENE_EDGES: GraphEdge[] = [
  { from: 'forklift', to: 'worker', relation: '1.8m · risk', highRisk: true },
  { from: 'forklift', to: 'pallet', relation: 'approaching' },
  { from: 'worker', to: 'pallet', relation: 'bay 4' },
  { from: 'worker', to: 'cone', relation: 'cone line' },
];

const MEMORY_FILTERS: { id: MemoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'high_risk', label: 'High Risk ≥60%' },
  { id: 'high_conf', label: 'High Conf ≥85%' },
];

const matchesMemoryFilter = (node: GraphNode, activeFilter: MemoryFilter): boolean => {
  if (activeFilter === 'high_risk') return node.cascadeRisk >= 60;
  if (activeFilter === 'high_conf') return node.confidence >= 85;
  return true;
};

const SceneGraphVaultWidget: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<MemoryFilter>('all');
  const [selectedId, setSelectedId] = useState<string>('worker');

  const selectedNode =
    SCENE_NODES.find((n) => n.id === selectedId) || SCENE_NODES[0];

  const getNodeById = (id: string) =>
    SCENE_NODES.find((n) => n.id === id) || SCENE_NODES[0];

  return (
    <div className="mt-5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
      {/* Smart filter pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="KernelPool smart filters">
          {MEMORY_FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(f.id);
                  if (!matchesMemoryFilter(selectedNode, f.id)) {
                    const firstMatch = SCENE_NODES.find((n) =>
                      matchesMemoryFilter(n, f.id)
                    );
                    if (firstMatch) setSelectedId(firstMatch.id);
                  }
                }}
                className={`rounded-[6px] border px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                  active
                    ? 'border-[#10B981]/40 bg-[#10B981]/15 text-[var(--primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--muted-foreground)] hover:border-[var(--border-hover)] hover:text-[var(--fg-primary)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
          <Command className="h-2.5 w-2.5" />
          <span>K</span>
        </span>
      </div>

      {/* Interactive SVG Scene Graph */}
      <div className="mt-3 overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] bg-grid-subtle">
        <svg
          viewBox="0 0 360 144"
          className="h-[140px] w-full select-none"
          role="group"
          aria-label="Interactive KernelPool spatial scene graph"
        >
          {/* Spatial relation edges */}
          {SCENE_EDGES.map((edge) => {
            const fromNode = getNodeById(edge.from);
            const toNode = getNodeById(edge.to);
            const touchesSelected =
              edge.from === selectedId || edge.to === selectedId;
            const bothMatch =
              matchesMemoryFilter(fromNode, filter) &&
              matchesMemoryFilter(toNode, filter);
            const midX = (fromNode.x + toNode.x) / 2;
            const midY = (fromNode.y + toNode.y) / 2;
            const strokeColor = edge.highRisk ? '#F43F5E' : '#10B981';

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={touchesSelected ? strokeColor : 'var(--muted-foreground)'}
                  strokeWidth={touchesSelected ? 1.75 : 1}
                  strokeOpacity={touchesSelected ? 0.9 : bothMatch ? 0.32 : 0.14}
                  strokeDasharray={touchesSelected ? '5 3' : '3 3'}
                  className={
                    touchesSelected && !prefersReducedMotion
                      ? 'animate-dash-flow'
                      : undefined
                  }
                />
                {touchesSelected && (
                  <g>
                    <rect
                      x={midX - 30}
                      y={midY - 9}
                      width="60"
                      height="14"
                      rx="3"
                      fill="var(--surface-card)"
                      stroke={strokeColor}
                      strokeOpacity="0.45"
                      strokeWidth="0.75"
                    />
                    <text
                      x={midX}
                      y={midY + 0.5}
                      textAnchor="middle"
                      className="font-mono text-[7.5px]"
                      fill={strokeColor}
                    >
                      {edge.relation}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Interactive object nodes */}
          {SCENE_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const matches = matchesMemoryFilter(node, filter);
            const isHighRisk = node.cascadeRisk >= 60;
            const nodeAccent = isHighRisk ? '#F43F5E' : '#10B981';

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label} (${node.kernelId}), persistence ${node.persistence}%, cascade risk ${node.cascadeRisk}%`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
                style={{ opacity: matches || isSelected ? 1 : 0.34, transition: 'opacity 160ms ease' }}
              >
                {/* Generous transparent hit target for reliable clicks */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={22}
                  fill="transparent"
                  pointerEvents="all"
                />

                {/* Skydive corner reticle around selected node */}
                {isSelected && (
                  <g stroke={nodeAccent} strokeWidth="1.25" fill="none">
                    <path d={`M ${node.x - 16} ${node.y - 10} L ${node.x - 16} ${node.y - 15} L ${node.x - 11} ${node.y - 15}`} />
                    <path d={`M ${node.x + 11} ${node.y - 15} L ${node.x + 16} ${node.y - 15} L ${node.x + 16} ${node.y - 10}`} />
                    <path d={`M ${node.x - 16} ${node.y + 10} L ${node.x - 16} ${node.y + 15} L ${node.x - 11} ${node.y + 15}`} />
                    <path d={`M ${node.x + 11} ${node.y + 15} L ${node.x + 16} ${node.y + 15} L ${node.x + 16} ${node.y + 10}`} />
                  </g>
                )}

                {/* Outer halo */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 11 : 8.5}
                  fill="var(--surface-card)"
                  stroke={isSelected ? nodeAccent : 'var(--border-hover)'}
                  strokeWidth={isSelected ? 1.6 : 1}
                />
                {/* Inner indicator */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={3.5}
                  fill={nodeAccent}
                />

                {/* Label pill */}
                <rect
                  x={node.x - 39}
                  y={node.y + 15}
                  width="78"
                  height="15"
                  rx="4"
                  fill="var(--surface-elevated)"
                  stroke={isSelected ? nodeAccent : 'var(--border-hairline)'}
                  strokeOpacity={isSelected ? 0.6 : 1}
                  strokeWidth="0.8"
                />
                <text
                  x={node.x}
                  y={node.y + 25}
                  textAnchor="middle"
                  className="font-mono text-[8px] font-medium"
                  fill={isSelected ? 'var(--fg-primary)' : 'var(--muted-foreground)'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected KernelPool telemetry readout */}
      <div className="mt-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-semibold text-[var(--primary)]">
              {selectedNode.kernelId}
            </span>
            <span className="text-xs font-medium text-[var(--fg-primary)]">
              {selectedNode.label}
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-[var(--muted-foreground)]">
              · {selectedNode.cropMeta}
            </span>
          </div>
          <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
            POST /api/similarity/search
          </span>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-2 border-t border-[var(--border-hairline)] pt-2 font-mono tabular-nums text-[11px]">
          <div>
            <span className="block text-[9px] uppercase tracking-[0.05em] text-[var(--muted-foreground)]">
              persistence
            </span>
            <span className="font-semibold text-[var(--primary)]">
              {selectedNode.persistence.toFixed(1)}%
            </span>
          </div>
          <div>
            <span className="block text-[9px] uppercase tracking-[0.05em] text-[var(--muted-foreground)]">
              cascade_risk
            </span>
            <span
              className={`font-semibold ${
                selectedNode.cascadeRisk >= 60
                  ? 'text-[var(--alert)]'
                  : 'text-[var(--fg-primary)]'
              }`}
            >
              {selectedNode.cascadeRisk.toFixed(1)}%
            </span>
          </div>
          <div>
            <span className="block text-[9px] uppercase tracking-[0.05em] text-[var(--muted-foreground)]">
              confidence
            </span>
            <span className="font-semibold text-[var(--fg-primary)]">
              {selectedNode.confidence.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Card 3 Micro-Widget: Scorecard + Dots Watchers + Signed Webhook Stream ── */
interface WatcherTemplate {
  id: string;
  label: string;
  target: string;
  signature: string;
  timestamp: string;
  eventDetail: string;
}

const WATCHER_TEMPLATES: WatcherTemplate[] = [
  {
    id: 'ppe',
    label: 'PPE Missing',
    target: 'Slack #ehs-alerts',
    signature: 'sha256=9c4f1d2e8a7b…',
    timestamp: '11:42:16Z',
    eventDetail: 'KRN-209 · hard hat absent',
  },
  {
    id: 'stockout',
    label: 'Shelf Stockout',
    target: 'Zapier ERP Sync',
    signature: 'sha256=4a8b0f7e3c1a…',
    timestamp: '11:39:04Z',
    eventDetail: 'Aisle 7 · facing <35%',
  },
  {
    id: 'bag',
    label: 'After-Hours Bag',
    target: 'n8n SecOps Flow',
    signature: 'sha256=7e3c1a502d9f…',
    timestamp: '11:44:02Z',
    eventDetail: 'North Gate · stationary >9s',
  },
];

const ReportsAndWatchersWidget: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [armedIds, setArmedIds] = useState<string[]>(['ppe', 'stockout']);

  const toggleTemplate = (id: string) => {
    setArmedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeEvents = WATCHER_TEMPLATES.filter((t) => armedIds.includes(t.id));

  return (
    <div className="mt-5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
      {/* Compact Audit Scorecard paired with DotMatrix alert */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <DotMatrix state="alert" size="sm" label="Elevated audit alert status" />
          <div>
            <div className="flex items-center gap-2 font-mono tabular-nums text-xs font-semibold text-[var(--fg-primary)]">
              <span>84 / 100</span>
              <span className="text-[var(--muted-foreground)]">·</span>
              <span>Grade B</span>
              <span className="rounded-[5px] border border-[#F43F5E]/30 bg-[#F43F5E]/10 px-1.5 py-0.5 text-[10px] font-medium text-[var(--alert)]">
                Elevated
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
              /r/bay4-ppe-audit-84b · Branded PDF · 30-photo batch
            </p>
          </div>
        </div>
        <span className="font-mono text-[10px] text-[var(--primary)]">
          Verified
        </span>
      </div>

      {/* Clickable 1-click Dots watcher template toggles */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="1-click watcher templates">
        {WATCHER_TEMPLATES.map((tpl) => {
          const armed = armedIds.includes(tpl.id);
          return (
            <button
              key={tpl.id}
              type="button"
              aria-pressed={armed}
              onClick={() => toggleTemplate(tpl.id)}
              className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 font-mono text-[10px] font-medium transition-colors ${
                armed
                  ? 'border-[#10B981]/40 bg-[#10B981]/15 text-[var(--primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--muted-foreground)] hover:border-[var(--border-hover)] hover:text-[var(--fg-primary)]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  armed ? 'bg-[var(--primary)]' : 'bg-[var(--muted-foreground)]/40'
                }`}
                aria-hidden="true"
              />
              <span>{tpl.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live Webhook Activity Stream */}
      <div className="mt-2.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)]">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-2.5 py-1.5 font-mono text-[10px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <Webhook className="h-3 w-3 text-[var(--primary)]" />
            <span>GET /api/watch-rules/events</span>
          </span>
          <span className="tabular-nums text-[var(--fg-primary)]">
            {activeEvents.length} armed
          </span>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] min-h-[82px]">
          <AnimatePresence initial={false} mode="popLayout">
            {activeEvents.length === 0 ? (
              <motion.div
                key="empty"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                className="px-2.5 py-5 text-center font-mono text-[10px] text-[var(--muted-foreground)]"
              >
                All watch templates paused — click a template above to arm signed webhooks.
              </motion.div>
            ) : (
              activeEvents.map((ev) => (
                <motion.div
                  key={ev.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="px-2.5 py-2"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="truncate font-medium text-[var(--fg-primary)]">
                      {ev.target}
                      <span className="font-normal text-[var(--muted-foreground)]">
                        {' '}· {ev.eventDetail}
                      </span>
                    </span>
                    <span className="shrink-0 tabular-nums text-[var(--primary)]">
                      200 OK
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-between gap-2 font-mono tabular-nums text-[9.5px] text-[var(--muted-foreground)]">
                    <span className="truncate">
                      X-CORE-Signature: <span className="text-[var(--fg-primary)]/80">{ev.signature}</span>
                    </span>
                    <span className="shrink-0">{ev.timestamp}</span>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/* ── Card 4 Micro-Widget: BYOK Vault Switcher + Live POST /api/mcp Status ── */
interface ByokProvider {
  id: 'gemini' | 'openai' | 'qwen';
  label: string;
  modeLabel: string;
  isByok: boolean;
  keyMask: string;
  cipherNote: string;
  latency: string;
}

const BYOK_PROVIDERS: ByokProvider[] = [
  {
    id: 'gemini',
    label: 'Gemini 2.5 Flash',
    modeLabel: 'CORE Managed',
    isByok: false,
    keyMask: 'core_managed_vlm_default',
    cipherNote: 'Zero-config default · Fernet BYOK optional',
    latency: '1.4s avg',
  },
  {
    id: 'openai',
    label: 'OpenAI GPT-4o',
    modeLabel: 'Fernet BYOK',
    isByok: true,
    keyMask: 'sk-proj-••••••••••••9f2a',
    cipherNote: 'Fernet AES-128 encrypted at rest · Direct quota',
    latency: '1.9s avg',
  },
  {
    id: 'qwen',
    label: 'Qwen-VL-Max',
    modeLabel: 'Fernet BYOK',
    isByok: true,
    keyMask: 'sk-dash-••••••••••••4c1e',
    cipherNote: 'Fernet AES-128 encrypted at rest · DashScope VLM',
    latency: '1.7s avg',
  },
];

const McpAndByokWidget: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [providerId, setProviderId] = useState<ByokProvider['id']>('gemini');
  const [mcpExpanded, setMcpExpanded] = useState(false);
  const [pingCount, setPingCount] = useState(0);

  const activeProvider =
    BYOK_PROVIDERS.find((p) => p.id === providerId) || BYOK_PROVIDERS[0];
  const pingLatencies = ['38ms', '41ms', '34ms', '39ms'];
  const currentLatency = pingLatencies[pingCount % pingLatencies.length];

  return (
    <div className="mt-5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
      {/* BYOK Provider Switcher */}
      <div
        role="tablist"
        aria-label="Encrypted BYOK VLM provider switcher"
        className="grid grid-cols-3 gap-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-1"
      >
        {BYOK_PROVIDERS.map((provider) => {
          const active = provider.id === providerId;
          return (
            <button
              key={provider.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setProviderId(provider.id)}
              className={`relative rounded-[5px] px-2 py-1.5 text-left transition-colors ${
                active
                  ? 'text-[var(--fg-primary)]'
                  : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : 'byok-provider-active'}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-[5px] border border-[#10B981]/35 bg-[#10B981]/10"
                />
              )}
              <span className="relative z-10 block truncate font-mono text-[10px] font-semibold">
                {provider.label}
              </span>
              <span className="relative z-10 mt-0.5 block truncate font-mono text-[9px] text-[var(--muted-foreground)]">
                {provider.modeLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Encrypted Vault Telemetry Box */}
      <div className="mt-2.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--primary)]">
            {activeProvider.isByok ? (
              <Lock className="h-3 w-3" />
            ) : (
              <KeyRound className="h-3 w-3" />
            )}
            <span>
              {activeProvider.isByok ? 'Fernet Encrypted Vault' : 'Managed Default Route'}
            </span>
          </span>
          <span className="font-mono tabular-nums text-[10px] text-[var(--muted-foreground)]">
            {activeProvider.latency}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px]">
          <code className="truncate text-[var(--fg-primary)]">
            {activeProvider.keyMask}
          </code>
          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-[var(--primary)]">
            <Check className="h-3 w-3" />
            <span>Active</span>
          </span>
        </div>
        <p className="mt-1 font-mono text-[10px] text-[var(--muted-foreground)]">
          {activeProvider.cipherNote}
        </p>
      </div>

      {/* Live clickable POST /api/mcp endpoint status row */}
      <div className="mt-2.5 overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)]">
        <button
          type="button"
          onClick={() => {
            setMcpExpanded((prev) => !prev);
            setPingCount((c) => c + 1);
          }}
          aria-expanded={mcpExpanded}
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left transition-colors hover:bg-[var(--surface-elevated)]"
        >
          <div className="flex min-w-0 items-center gap-2 font-mono text-[11px]">
            <span className="rounded-[4px] bg-[#10B981]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--primary)]">
              POST
            </span>
            <span className="truncate font-medium text-[var(--fg-primary)]">
              /api/mcp
            </span>
            <span className="hidden sm:inline text-[10px] text-[var(--muted-foreground)]">
              v{DEFAULT_MCP_INFO.version}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 font-mono tabular-nums text-[10px]">
            <span className="inline-flex items-center gap-1 text-[var(--primary)] font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              200 OK · {DEFAULT_MCP_INFO.tool_count} tools
            </span>
            <span className="text-[var(--muted-foreground)]">{currentLatency}</span>
            <span className="text-[var(--muted-foreground)]" aria-hidden="true">
              {mcpExpanded ? '▾' : '▸'}
            </span>
          </div>
        </button>

        <AnimatePresence initial={false}>
          {mcpExpanded && (
            <motion.div
              initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="border-t border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2.5"
            >
              <div className="flex items-center justify-between font-mono text-[9.5px] text-[var(--muted-foreground)] mb-1.5">
                <span>JSON-RPC 2.0 · {DEFAULT_MCP_INFO.name}</span>
                <span>protocol {DEFAULT_MCP_INFO.protocolVersion}</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {DEFAULT_MCP_INFO.tools.map((tool) => (
                  <span
                    key={tool.name}
                    className="truncate rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-1.5 py-0.5 font-mono text-[9.5px] text-[var(--fg-primary)]"
                  >
                    {tool.name}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ── Main Section 4 Component: Skydive Spatial PlatformBento ─────────────── */
export const PlatformBento: React.FC = () => {
  return (
    <section
      id="platform"
      className="relative py-16 sm:py-24 bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="eyebrow">PLATFORM ARCHITECTURE</p>
          <h2 className="mt-3 font-semibold text-2xl sm:text-4xl tracking-[-0.03em] leading-[1.12] text-[var(--fg-primary)]">
            One visual intelligence core. Built for audit ops and agent loops.
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--muted-foreground)]">
            Layer 1 persistence physics meets Layer 2 VLM grounding—from interactive Skydive video
            tracks and isolated visual memory to signed webhook watchers and native MCP tools.
          </p>
        </div>

        {/* 2×2 Precision Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Card 1: 12-Second Async Video Tracking & Skydive Canvas */}
          <SpotlightBentoCard>
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--primary)]">
                  <Radar className="h-3.5 w-3.5" />
                  <span>01 · Layer 1 Tracking &amp; Skydive</span>
                </span>
                <span className="font-mono tabular-nums text-[10px] text-[var(--muted-foreground)]">
                  ~12s async
                </span>
              </div>

              <h3 className="mt-3 text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                12-Second Async Video Tracking &amp; Skydive Canvas
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                Single-pass V2 OVIS with Kalman smoothing and Boltzmann persistence decay holds
                object identity across occlusions. Inspect with interactive{' '}
                <span className="font-mono text-[12px] text-[var(--fg-primary)]">1x–2x</span> zoom,
                spatial relation vectors, voice-first ODIN steering via Web Speech API, and
                click-to-inspect <span className="text-[var(--fg-primary)] font-medium">Watch with Agent</span> handoffs.
              </p>

              <TrackingSparklineWidget />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-hairline)]">
              <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                V2 OVIS · Relation Vectors · Web Speech API
              </span>
              <a
                href={LINKS.studio}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--fg-primary)] hover:text-[var(--primary)] transition-colors"
              >
                <span>Open Audit Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            </div>
          </SpotlightBentoCard>

          {/* Card 2: Spatial Visual Memory Vault & Scene Graph */}
          <SpotlightBentoCard>
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--primary)]">
                  <Network className="h-3.5 w-3.5" />
                  <span>02 · Isolated KernelPool Vault</span>
                </span>
                <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                  Per-user namespace
                </span>
              </div>

              <h3 className="mt-3 text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                Spatial Visual Memory Vault &amp; Scene Graph
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                Isolated per-user <span className="font-mono text-[12px] text-[var(--fg-primary)]">KernelPool</span>{' '}
                with real cropped thumbnails, semantic text + drop-a-photo visual similarity search (
                <span className="font-mono text-[12px] text-[var(--fg-primary)]">POST /api/similarity/search</span>
                ), smart filter pills (High Risk ≥60%, High Conf ≥85%, Connected), Skydive-reticle
                lightbox, and a global{' '}
                <span className="font-mono text-[12px] text-[var(--fg-primary)]">⌘K</span> Command Palette.
              </p>

              <SceneGraphVaultWidget />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-hairline)]">
              <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                Cropped Thumbnails · Skydive Lightbox · ⌘K
              </span>
              <a
                href={LINKS.memory}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--fg-primary)] hover:text-[var(--primary)] transition-colors"
              >
                <span>Open Memory Vault</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            </div>
          </SpotlightBentoCard>

          {/* Card 3: Executive PDFs, Batch Audits & Autonomous Watch Agents */}
          <SpotlightBentoCard>
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--primary)]">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>03 · Reports &amp; Autonomous Watchers</span>
                </span>
                <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                  HMAC-SHA256
                </span>
              </div>

              <h3 className="mt-3 text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                Executive PDFs, Batch Audits &amp; Autonomous Watch Agents
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                Export executive PDFs with burned-in bounding-box snapshots and custom client org
                branding, run 30-photo batch thumbnail audits with scorecards and{' '}
                <span className="font-mono text-[12px] text-[var(--fg-primary)]">/r/:slug</span> share
                links, or arm 1-click Dots watcher templates firing HMAC-signed webhooks to Slack,
                Zapier, Make, and n8n.
              </p>

              <ReportsAndWatchersWidget />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-hairline)]">
              <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                Slack · Zapier · Make · n8n · /r/:slug
              </span>
              <a
                href={LINKS.reports}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--fg-primary)] hover:text-[var(--primary)] transition-colors"
              >
                <span>Reports &amp; Watchers</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            </div>
          </SpotlightBentoCard>

          {/* Card 4: Native MCP Server, Live Inspector & Encrypted BYOK Vault */}
          <SpotlightBentoCard>
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--primary)]">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>04 · Native MCP &amp; BYOK Vault</span>
                </span>
                <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                  JSON-RPC 2.0
                </span>
              </div>

              <h3 className="mt-3 text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                Native MCP Server, Live Inspector &amp; Encrypted BYOK Vault
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                Connect Claude, Cursor, or custom agent loops to 6 live JSON-RPC tools over{' '}
                <span className="font-mono text-[12px] text-[var(--fg-primary)]">POST /api/mcp</span>{' '}
                (<span className="font-mono text-[12px] text-[var(--fg-primary)]">core-visual-memory</span>{' '}
                v2.0.0) with an interactive in-app REST + MCP playground, Fernet-encrypted BYOK
                keys (Gemini 2.5 Flash, OpenAI GPT-4o, Alibaba Qwen-VL-Max),{' '}
                <span className="font-mono text-[12px] text-[var(--fg-primary)]">⌘K</span> command
                bar, and portable JSON export/import.
              </p>

              <McpAndByokWidget />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-hairline)]">
              <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                REST + MCP Playground · Portable JSON · ⌘K
              </span>
              <a
                href={LINKS.developers}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--fg-primary)] hover:text-[var(--primary)] transition-colors"
              >
                <span>Developer Console</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            </div>
          </SpotlightBentoCard>
        </div>
      </div>
    </section>
  );
};
