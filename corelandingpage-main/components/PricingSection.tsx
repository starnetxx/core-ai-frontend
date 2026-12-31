import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Check,
  Coins,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { BillingConfig, LINKS } from '../lib/coreConfig';

type BillingCycle = 'monthly' | 'annual';
type Currency = 'USD' | 'NGN';

interface PricingSectionProps {
  billing: BillingConfig;
}

const SANDBOX_FEATURES = [
  '50 image & video analyses/mo',
  '200 visual memory objects',
  'Full taste of ODIN Chat, Search & Scene Graph',
  'All 5 industry audit presets',
  'Watermarked PDF & Excel exports',
  '100 REST API calls/mo + 1 API key',
] as const;

const PRO_FEATURES = [
  '500 image & video analyses/mo',
  '5,000 visual memory objects',
  'Unlimited ODIN Chat & Semantic Search',
  'Unbranded Executive PDF & Excel Reports',
  'Shareable /r/:slug links',
  'Batch inspection (up to 30 files)',
  '5 Watch Rules & Slack/Zapier/n8n Webhooks',
  '2,000 API calls/mo + BYOK (Gemini/OpenAI/Qwen) + MCP Server',
] as const;

const BUSINESS_FEATURES = [
  'Unlimited analyses & high-throughput API limits',
  'Unlimited visual memory objects',
  'Custom organization branding on PDF reports',
  'Unlimited Watch Rules & signed Webhook streams',
  'Multi-provider BYOK encryption vault',
  'Priority async video queue',
  'Dedicated WhatsApp / Slack onboarding support',
] as const;

const PILOT_DELIVERABLES = [
  'Custom detection presets',
  'Slack / WhatsApp / n8n webhook wiring',
  'Custom-branded executive PDFs',
  'Dedicated engineering onboarding',
] as const;

function computeRecurringPrice(
  price: { USD: number; NGN: number },
  currency: Currency,
  cycle: BillingCycle
): number {
  const base = price[currency];
  if (cycle === 'monthly') return base;
  if (currency === 'USD') {
    return Math.round(base * 0.8);
  }
  return Math.round((base * 0.8) / 1000) * 1000;
}

function formatMoney(amount: number, currency: Currency): string {
  if (currency === 'USD') {
    return `$${amount.toLocaleString('en-US')}`;
  }
  return `₦${amount.toLocaleString('en-NG')}`;
}

function formatPerCredit(amount: number, credits: number, currency: Currency): string {
  if (credits <= 0) return '';
  if (currency === 'USD') {
    return `$${(amount / credits).toFixed(2)}/credit`;
  }
  return `₦${Math.round(amount / credits).toLocaleString('en-NG')}/credit`;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ billing }) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [currency, setCurrency] = useState<Currency>('USD');
  const prefersReducedMotion = useReducedMotion();

  const springTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 440, damping: 34 };

  const proMonthlyBase = billing.prices.pro[currency];
  const proDisplay = computeRecurringPrice(billing.prices.pro, currency, billingCycle);
  const proAnnualSavings = (proMonthlyBase - proDisplay) * 12;

  const businessMonthlyBase = billing.prices.business[currency];
  const businessDisplay = computeRecurringPrice(billing.prices.business, currency, billingCycle);
  const businessAnnualSavings = (businessMonthlyBase - businessDisplay) * 12;

  const pack100 = billing.credit_packs.pack_100;
  const pack350 = billing.credit_packs.pack_350;

  const pilotSetup = currency === 'USD' ? '$299' : '₦450,000';
  const pilotMonthly = formatMoney(billing.prices.business[currency], currency);

  return (
    <section
      id="pricing"
      className="relative py-20 sm:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">HYBRID PRICING</p>
            <h2 className="font-semibold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.12] text-[var(--fg-primary)]">
              Start free. Scale with subscriptions or prepaid credit packs.
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
              Predictable monthly capacity for operations teams and AI agents, paired with
              non-expiring prepaid packs for burst inspections and client audits.
            </p>
          </div>

          {/* Toggle Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Billing Cycle Switch */}
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex items-center p-1 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)]"
            >
              {(
                [
                  { id: 'monthly', label: 'Monthly' },
                  { id: 'annual', label: 'Annual', badge: '-20%' },
                ] as const
              ).map((option) => {
                const active = billingCycle === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setBillingCycle(option.id)}
                    className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[6px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60 ${
                      active
                        ? 'text-[var(--fg-primary)]'
                        : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="billing-cycle"
                        transition={springTransition}
                        className="absolute inset-0 -z-10 rounded-[6px] bg-[var(--surface-card)] border border-[var(--border-hairline)] shadow-hairline"
                      />
                    )}
                    <span>{option.label}</span>
                    {'badge' in option && (
                      <span className="font-mono tabular-nums text-[10px] font-semibold px-1.5 py-0.5 rounded-[6px] bg-[#10B981]/15 text-[#0D9668] dark:text-[#10B981]">
                        {option.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Currency Switch */}
            <div
              role="group"
              aria-label="Display currency"
              className="inline-flex items-center p-1 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)]"
            >
              {(
                [
                  { id: 'USD', label: 'USD ($)' },
                  { id: 'NGN', label: 'NGN (₦)' },
                ] as const
              ).map((option) => {
                const active = currency === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCurrency(option.id)}
                    className={`relative z-10 px-3 py-1.5 text-xs font-mono font-medium rounded-[6px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60 ${
                      active
                        ? 'text-[var(--fg-primary)]'
                        : 'text-[var(--muted-foreground)] hover:text-[var(--fg-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="billing-currency"
                        transition={springTransition}
                        className="absolute inset-0 -z-10 rounded-[6px] bg-[var(--surface-card)] border border-[var(--border-hairline)] shadow-hairline"
                      />
                    )}
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3 Subscription Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Tier 1: Sandbox */}
          <div className="hairline-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                  Sandbox
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-mono font-medium border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--muted-foreground)]">
                  Free forever
                </span>
              </div>

              <p className="mt-2 text-xs text-[var(--muted-foreground)] leading-relaxed">
                Evaluate visual audits, ODIN memory chat, and REST API endpoints with zero commitment.
              </p>

              <div className="mt-6 pb-6 border-b border-[var(--border-hairline)]">
                <div className="flex items-baseline gap-1.5 min-h-[40px]">
                  <span className="font-semibold text-3xl xl:text-4xl tracking-[-0.035em] leading-none text-[var(--fg-primary)] tabular-nums">
                    {formatMoney(0, currency)}
                  </span>
                  <span className="text-xs font-mono text-[var(--muted-foreground)]">/mo</span>
                </div>
                <p className="mt-2 text-xs font-mono text-[var(--muted-foreground)] min-h-[16px] tabular-nums">
                  No credit card required
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {SANDBOX_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--fg-primary)]/90 leading-snug"
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 shrink-0 text-[var(--muted-foreground)]"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={LINKS.signup}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-medium border border-[var(--border-hairline)] bg-transparent text-[var(--fg-primary)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
              >
                <span>Start Free</span>
                <ArrowUpRight className="w-4 h-4 text-[var(--muted-foreground)]" />
              </a>
            </div>
          </div>

          {/* Tier 2: Pro (Highlighted) */}
          <div className="relative rounded-[10px] border border-[#10B981]/50 bg-[var(--surface-card)] shadow-hairline hover:shadow-hairline-hover transition-shadow p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#10B981]/70 to-transparent"
            />
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                  Pro
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-mono font-semibold bg-[#10B981]/10 text-[#0D9668] dark:text-[#10B981] border border-[#10B981]/35">
                  Most Popular
                </span>
              </div>

              <p className="mt-2 text-xs text-[var(--muted-foreground)] leading-relaxed">
                Unbranded client deliverables, 30-photo batch audits, Watch Rules, BYOK, and native MCP.
              </p>

              <div className="mt-6 pb-6 border-b border-[var(--border-hairline)]">
                <div className="flex items-baseline gap-2 min-h-[40px] whitespace-nowrap">
                  <span className="font-semibold text-3xl xl:text-4xl tracking-[-0.035em] leading-none text-[var(--fg-primary)] tabular-nums">
                    {formatMoney(proDisplay, currency)}
                  </span>
                  <span className="text-xs font-mono text-[var(--muted-foreground)]">/mo</span>
                  {billingCycle === 'annual' && (
                    <span className="text-xs font-mono text-[var(--muted-foreground)] line-through tabular-nums">
                      {formatMoney(proMonthlyBase, currency)}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs font-mono text-[#0D9668] dark:text-[#10B981] min-h-[16px] tabular-nums">
                  {billingCycle === 'annual'
                    ? `Billed annually · Save ${formatMoney(proAnnualSavings, currency)}/yr`
                    : 'Billed monthly · Switch to annual for -20%'}
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {PRO_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--fg-primary)] leading-snug"
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 shrink-0 text-[#0D9668] dark:text-[#10B981]"
                      strokeWidth={2.25}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={LINKS.billing}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-semibold bg-[#10B981] text-[#09090B] hover:bg-[#059669] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
              >
                <span>Upgrade to Pro</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Tier 3: Business */}
          <div className="hairline-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                  Business
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-mono font-medium border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--muted-foreground)]">
                  Teams &amp; Scale
                </span>
              </div>

              <p className="mt-2 text-xs text-[var(--muted-foreground)] leading-relaxed">
                High-throughput pipelines, custom-branded PDFs, unlimited watchers, and priority queues.
              </p>

              <div className="mt-6 pb-6 border-b border-[var(--border-hairline)]">
                <div className="flex items-baseline gap-2 min-h-[40px] whitespace-nowrap">
                  <span className="font-semibold text-3xl xl:text-4xl tracking-[-0.035em] leading-none text-[var(--fg-primary)] tabular-nums">
                    {formatMoney(businessDisplay, currency)}
                  </span>
                  <span className="text-xs font-mono text-[var(--muted-foreground)]">/mo</span>
                  {billingCycle === 'annual' && (
                    <span className="text-xs font-mono text-[var(--muted-foreground)] line-through tabular-nums">
                      {formatMoney(businessMonthlyBase, currency)}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs font-mono text-[var(--muted-foreground)] min-h-[16px] tabular-nums">
                  {billingCycle === 'annual'
                    ? `Billed annually · Save ${formatMoney(businessAnnualSavings, currency)}/yr`
                    : 'Billed monthly · Priority async queue'}
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {BUSINESS_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--fg-primary)]/90 leading-snug"
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 shrink-0 text-[#0D9668] dark:text-[#10B981]"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={LINKS.billing}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-semibold bg-[var(--fg-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
              >
                <span>Upgrade to Business</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Prepaid Credit Packs Row */}
        <div className="mt-10 pt-10 border-t border-[var(--border-hairline)]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[#0D9668] dark:text-[#10B981]">
                <Coins className="w-3.5 h-3.5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold tracking-[-0.015em] text-[var(--fg-primary)]">
                  Prepaid Credit Packs
                </h3>
                <p className="text-xs font-mono text-[var(--muted-foreground)]">
                  One-Time Top-Up · Credits Never Expire
                </p>
              </div>
            </div>
            <span className="text-xs font-mono text-[var(--muted-foreground)]">
              Stackable on Sandbox, Pro, or Business
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Audit Pack 100 */}
            <div className="hairline-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-base font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                    {pack100.name}
                  </h4>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-mono font-medium tabular-nums border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--fg-primary)]">
                    {pack100.credits.toLocaleString('en-US')} credits
                  </span>
                </div>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  Ideal for one-off inspections, unbranded PDFs &amp; API prototyping.
                </p>
                <p className="text-xs font-mono text-[var(--muted-foreground)] tabular-nums">
                  {formatPerCredit(pack100[currency], pack100.credits, currency)} · Never expires
                </p>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-[var(--border-hairline)]">
                <div className="text-left sm:text-right">
                  <span className="font-semibold text-2xl tracking-[-0.03em] text-[var(--fg-primary)] tabular-nums block leading-none">
                    {formatMoney(pack100[currency], currency)}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
                    one-time
                  </span>
                </div>
                <a
                  href={LINKS.billing}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--fg-primary)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-hover)] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
                >
                  <span>Buy Pack</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Studio Pack 350 */}
            <div className="hairline-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-base font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                    {pack350.name}
                  </h4>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-mono font-medium tabular-nums border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--fg-primary)]">
                    {pack350.credits.toLocaleString('en-US')} credits
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-mono font-medium bg-[#10B981]/10 text-[#0D9668] dark:text-[#10B981] border border-[#10B981]/30">
                    Best Value
                  </span>
                </div>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  Best-value prepaid bundle for client video audits, batch inspections &amp; developer bursts.
                </p>
                <p className="text-xs font-mono text-[var(--muted-foreground)] tabular-nums">
                  {formatPerCredit(pack350[currency], pack350.credits, currency)} · Never expires
                </p>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-[var(--border-hairline)]">
                <div className="text-left sm:text-right">
                  <span className="font-semibold text-2xl tracking-[-0.03em] text-[var(--fg-primary)] tabular-nums block leading-none">
                    {formatMoney(pack350[currency], currency)}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
                    one-time
                  </span>
                </div>
                <a
                  href={LINKS.billing}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-xs font-semibold border border-[#10B981]/40 bg-[#10B981]/10 text-[#0D9668] dark:text-[#10B981] hover:bg-[#10B981] hover:text-[#09090B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
                >
                  <span>Buy Pack</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Founding B2B Pilot Program Banner */}
        <div className="mt-6 relative overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60"
          />
          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[11px] font-mono font-semibold uppercase tracking-[0.04em] bg-[#10B981]/10 text-[#0D9668] dark:text-[#10B981] border border-[#10B981]/30">
                  <Building2 className="w-3 h-3" />
                  Founding B2B Pilot Program
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-mono border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--muted-foreground)]">
                  7-Day White-Glove Deployment
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[var(--fg-primary)]">
                Production CCTV, warehouse, retail, or API pipelines live in one week.
              </h3>

              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                7-day white-glove deployment for CCTV, warehouse, retail, or custom API pipelines:
                custom detection presets, Slack/WhatsApp/n8n webhook wiring, custom-branded
                executive PDFs, and dedicated engineering onboarding.
              </p>

              <div className="pt-1 flex flex-wrap gap-2">
                {PILOT_DELIVERABLES.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--fg-primary)]/90"
                  >
                    <Layers className="w-3 h-3 text-[#0D9668] dark:text-[#10B981]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:w-[332px] rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 flex flex-col justify-between gap-4 shrink-0">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                  Founding Pilot Rate
                </p>
                <p className="mt-2 font-semibold text-lg xl:text-xl tracking-[-0.025em] text-[var(--fg-primary)] tabular-nums leading-snug">
                  {pilotSetup}{' '}
                  <span className="text-xs font-mono font-normal text-[var(--muted-foreground)]">
                    setup
                  </span>{' '}
                  <span className="text-[var(--muted-foreground)] font-normal">+</span>{' '}
                  {pilotMonthly}
                  <span className="text-xs font-mono font-normal text-[var(--muted-foreground)]">
                    /mo
                  </span>
                </p>
                <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">
                  Includes full Business entitlements &amp; direct engineering channel.
                </p>
              </div>

              <a
                href={LINKS.signup}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-semibold bg-[var(--fg-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60"
              >
                <span>Book Founding Pilot</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Payment Trust Footnote */}
        <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-[var(--muted-foreground)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1.5 text-[var(--fg-primary)] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0D9668] dark:text-[#10B981]" />
              <span>Secure global checkout:</span>
            </span>

            <span className="inline-flex items-center gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  billing.stripe_enabled ? 'bg-[#10B981]' : 'bg-[var(--muted-foreground)]/40'
                }`}
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[var(--fg-primary)]">Stripe</strong> (Global
                USD cards)
              </span>
            </span>

            <span className="text-[var(--border-hover)]" aria-hidden="true">
              ·
            </span>

            <span className="inline-flex items-center gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  billing.paystack_enabled ? 'bg-[#10B981]' : 'bg-[var(--muted-foreground)]/40'
                }`}
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[var(--fg-primary)]">Paystack</strong> (NGN,
                Africa &amp; international cards)
              </span>
            </span>
          </div>

          <a
            href={LINKS.pricing}
            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-primary)] hover:text-[#0D9668] dark:hover:text-[#10B981] transition-colors shrink-0"
          >
            <span>Compare full limits &amp; pricing</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
