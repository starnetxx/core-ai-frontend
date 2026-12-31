import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Check,
  ClipboardCheck,
  HardHat,
  Package,
  ScanEye,
  ShieldAlert,
  Video,
} from 'lucide-react';
import {
  DEFAULT_PRESETS,
  LINKS,
  PresetConfig,
  PresetId,
  VERTICAL_SOLUTIONS,
  VerticalSolution,
} from '../lib/coreConfig';
import { DotMatrix } from './DotMatrix';

const VERTICAL_ICONS: Record<VerticalSolution['id'], React.ComponentType<{ className?: string }>> =
  {
    security_cctv: ShieldAlert,
    retail_inventory: Package,
    safety_ppe: HardHat,
    property_inspection: ClipboardCheck,
  };

function getRiskAppearance(riskLevel: string): {
  label: string;
  badgeClass: string;
  barClass: string;
  dotClass: string;
} {
  const normalized = riskLevel.toLowerCase();
  if (normalized === 'low') {
    return {
      label: 'Low Risk',
      badgeClass:
        'bg-[#10B981]/10 text-[#0D9668] dark:text-[#34D399] border border-[#10B981]/30',
      barClass: 'bg-[#10B981]',
      dotClass: 'bg-[#10B981]',
    };
  }
  if (normalized === 'high' || normalized === 'critical') {
    return {
      label: normalized === 'critical' ? 'Critical Risk' : 'High Risk',
      badgeClass:
        'bg-[#F43F5E]/10 text-[#E11D48] dark:text-[#FB7185] border border-[#F43F5E]/30',
      barClass: 'bg-[#F43F5E]',
      dotClass: 'bg-[#F43F5E]',
    };
  }
  return {
    label: 'Elevated Risk',
    badgeClass:
      'bg-[#F59E0B]/10 text-[#B45309] dark:text-[#FBBF24] border border-[#F59E0B]/30',
    barClass: 'bg-[#F59E0B]',
    dotClass: 'bg-[#F59E0B]',
  };
}

/**
 * Highlights persistent ObjectKernel IDs (e.g. KRN-410) and batch photo references
 * (e.g. #04) inline as crisp monospace badges.
 */
function renderGroundedOdinAnswer(answer: string): React.ReactNode {
  const tokenRegex = /\b(KRN-\d+)\b|(#\d{2})\b/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(answer)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(answer.slice(lastIndex, match.index));
    }

    const token = match[1] || match[2];
    nodes.push(
      <code
        key={`tok-${keyIdx++}`}
        className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded-[6px] font-mono text-[11.5px] tabular-nums bg-[#10B981]/10 text-[#0D9668] dark:text-[#34D399] border border-[#10B981]/25"
      >
        {token}
      </code>
    );

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < answer.length) {
    nodes.push(answer.slice(lastIndex));
  }

  return nodes;
}

export const SolutionsTabs: React.FC<{ presets: Record<PresetId, PresetConfig> }> = ({
  presets,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<VerticalSolution['id']>('security_cctv');

  const active = useMemo(
    () => VERTICAL_SOLUTIONS.find((item) => item.id === activeId) || VERTICAL_SOLUTIONS[0],
    [activeId]
  );

  const livePreset: PresetConfig = useMemo(() => {
    return presets?.[active.id] || DEFAULT_PRESETS[active.id];
  }, [presets, active.id]);

  const riskStyle = useMemo(
    () => getRiskAppearance(active.scorecard.risk_level),
    [active.scorecard.risk_level]
  );

  const clampedScore = Math.max(0, Math.min(100, active.scorecard.score));

  return (
    <section
      id="solutions"
      className="relative py-20 sm:py-24 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <p className="eyebrow mb-3">INDUSTRY AUDIT PRESETS</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.12] text-[var(--fg-primary)]">
            Purpose-built presets for high-stakes visual operations.
          </h2>
          <p className="mt-3.5 text-base text-[var(--muted-foreground)] leading-relaxed">
            Select a domain preset to tune object detection focus, chronological video tracking,
            autonomous watch rules, and executive scorecards—hydrated live from CORE&apos;s audit
            engine.
          </p>
        </div>

        {/* Interactive Vertical Preset Tab Selector */}
        <div
          role="tablist"
          aria-label="Industry audit presets"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 p-1.5 mb-7 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface)]"
        >
          {VERTICAL_SOLUTIONS.map((solution) => {
            const isActive = solution.id === active.id;
            const Icon = VERTICAL_ICONS[solution.id];
            return (
              <button
                key={solution.id}
                type="button"
                role="tab"
                id={`vertical-tab-${solution.id}`}
                aria-selected={isActive}
                aria-controls={`vertical-panel-${solution.id}`}
                onClick={() => setActiveId(solution.id)}
                className={`relative flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[8px] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60 ${
                  isActive
                    ? 'text-[var(--fg-primary)]'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="vertical-tab"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-hairline)] shadow-[var(--hairline-shadow)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[var(--primary)]' : 'opacity-65'
                    }`}
                  />
                  <span className="text-[13px] font-medium truncate">{solution.tabLabel}</span>
                </span>
                <span
                  className={`relative z-10 shrink-0 px-1.5 py-0.5 rounded-[6px] font-mono text-[10px] ${
                    isActive
                      ? 'bg-[#10B981]/10 text-[#0D9668] dark:text-[#34D399]'
                      : 'text-[var(--muted-foreground)] opacity-75'
                  }`}
                >
                  {solution.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated 12-Col Vertical Split */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`vertical-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`vertical-tab-${active.id}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Left 7 Cols: Preset Brief, Live Hydrated Focus, Watch Rule & CTA */}
            <div className="lg:col-span-7 hairline-card p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Vertical Badge + Preset Slug */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs font-mono font-medium bg-[#10B981]/10 text-[#0D9668] dark:text-[#34D399] border border-[#10B981]/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    {active.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
                    preset: <span className="text-[var(--fg-primary)]">{active.id}</span>
                  </span>
                </div>

                {/* Headline & Summary */}
                <div>
                  <h3 className="text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] leading-[1.2] text-[var(--fg-primary)]">
                    {active.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                    {active.summary}
                  </p>
                </div>

                {/* Live Hydrated Preset Focus Box */}
                <div className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface)] overflow-hidden">
                  <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--surface-elevated)]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                      Live Preset Spec · {livePreset.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#0D9668] dark:text-[#34D399]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      /api/presets
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--border-hairline)]">
                    <div className="p-4 flex items-start gap-3">
                      <ScanEye className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] text-[var(--fg-primary)] font-medium mb-1">
                          detect_focus
                        </div>
                        <p className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                          {livePreset.detect_focus}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 flex items-start gap-3">
                      <Video className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] text-[var(--fg-primary)] font-medium mb-1">
                          video_focus
                        </div>
                        <p className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                          {livePreset.video_focus}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Autonomous Watch Rule Pill */}
                <div className="flex flex-wrap items-center gap-2.5 px-3.5 py-2.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)]">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.05em] text-[var(--primary)] shrink-0">
                    <BellRing className="w-3.5 h-3.5" />
                    Watch Rule
                  </span>
                  <span className="text-[var(--border-hover)]" aria-hidden="true">
                    |
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
                    <span className="font-medium text-[var(--fg-primary)]">
                      {active.watcherName}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--muted-foreground)]" />
                    <span className="font-mono text-[12px] text-[var(--muted-foreground)]">
                      {active.watcherChannel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Deliverable Tags + Primary CTA */}
              <div className="pt-5 border-t border-[var(--border-hairline)] space-y-4">
                <div className="flex flex-wrap gap-2">
                  {active.deliverables.map((deliverable) => (
                    <span
                      key={deliverable}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] text-xs text-[var(--fg-primary)]"
                    >
                      <Check className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                      <span>{deliverable}</span>
                    </span>
                  ))}
                </div>

                <div>
                  <a
                    href={LINKS.studio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-medium bg-[var(--fg-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
                  >
                    <span>Launch this preset in Studio</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Executive Audit Scorecard + Grounded ODIN Q&A */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {/* Audit Scorecard Card */}
              <div className="hairline-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    Audit Scorecard
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[6px] font-mono text-[11px] font-medium ${riskStyle.badgeClass}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${riskStyle.dotClass}`} />
                    {riskStyle.label}
                  </span>
                </div>

                {/* Score / 100 + Grade */}
                <div className="flex items-end justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
                  <div>
                    <div className="flex items-baseline gap-1 tabular-nums">
                      <span className="text-4xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)]">
                        {active.scorecard.score}
                      </span>
                      <span className="text-sm font-mono text-[var(--muted-foreground)]">/100</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                      Composite compliance &amp; spatial stability score
                    </p>
                  </div>

                  <div className="flex flex-col items-center justify-center px-3.5 py-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] min-w-[68px]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                      Grade
                    </span>
                    <span className="font-mono text-xl font-semibold text-[var(--fg-primary)] tabular-nums leading-tight mt-0.5">
                      {active.scorecard.grade}
                    </span>
                  </div>
                </div>

                {/* Subtle Score Progress Bar */}
                <div className="mt-4 mb-4">
                  <div className="h-1.5 w-full rounded-full bg-[var(--surface-elevated)] overflow-hidden">
                    <motion.div
                      initial={prefersReducedMotion ? false : { width: 0 }}
                      animate={{ width: `${clampedScore}%` }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                      }
                      className={`h-full rounded-full ${riskStyle.barClass}`}
                    />
                  </div>
                </div>

                {/* Top 2 Recommended Action Items */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)] mb-2.5">
                    Recommended Actions
                  </div>
                  <ol className="space-y-2.5">
                    {active.scorecard.action_items.slice(0, 2).map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[var(--fg-primary)]"
                      >
                        <span className="shrink-0 mt-0.5 font-mono text-[11px] tabular-nums text-[var(--muted-foreground)] px-1.5 py-0.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)]">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Grounded ODIN Q&A Card */}
              <div className="hairline-card p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <DotMatrix state="idle" size="sm" label="ODIN visual memory active" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--fg-primary)] font-medium">
                        ODIN Visual Memory Q&amp;A
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-[6px] font-mono text-[10px] bg-[#10B981]/10 text-[#0D9668] dark:text-[#34D399] border border-[#10B981]/25">
                      Grounded
                    </span>
                  </div>

                  {/* Operator Prompt */}
                  <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                      Operator Query
                    </div>
                    <p className="text-[13px] leading-relaxed text-[var(--fg-primary)] font-medium">
                      &ldquo;{active.odinQ}&rdquo;
                    </p>
                  </div>

                  {/* Grounded ODIN Response */}
                  <div className="border-l-2 border-[var(--primary)] pl-3.5 py-0.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--primary)] mb-1">
                      ODIN · Persistent Kernel Citation
                    </div>
                    <p className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                      {renderGroundedOdinAnswer(active.odinA)}
                    </p>
                  </div>
                </div>

                {/* Secondary CTA Link */}
                <div className="pt-3.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
                    Isolated KernelPool
                  </span>
                  <a
                    href={LINKS.chat}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--fg-primary)] hover:text-[var(--primary)] transition-colors"
                  >
                    <span>Ask ODIN in App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
