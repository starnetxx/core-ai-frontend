import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { APP_LINKS, BillingConfig, DEFAULT_BILLING_CONFIG } from '../lib/coreApi';

interface PricingSectionProps {
  billing?: BillingConfig;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  billing = DEFAULT_BILLING_CONFIG,
}) => {
  const [annual, setAnnual] = useState(false);
  const [currency, setCurrency] = useState<'USD' | 'NGN'>('USD');

  const formatAmount = (usd: number, ngn: number, applyAnnualDiscount = false) => {
    if (currency === 'USD') {
      const value = applyAnnualDiscount ? Math.round(usd * 0.8) : usd;
      return `$${value.toLocaleString('en-US')}`;
    }
    const value = applyAnnualDiscount
      ? Math.round((ngn * 0.8) / 1000) * 1000
      : ngn;
    return `₦${value.toLocaleString('en-NG')}`;
  };

  const proPrice = formatAmount(billing.prices.pro.USD, billing.prices.pro.NGN, annual);
  const businessPrice = formatAmount(
    billing.prices.business.USD,
    billing.prices.business.NGN,
    annual
  );
  const pack100Price = formatAmount(
    billing.credit_packs.pack_100.USD,
    billing.credit_packs.pack_100.NGN,
    false
  );
  const pack350Price = formatAmount(
    billing.credit_packs.pack_350.USD,
    billing.credit_packs.pack_350.NGN,
    false
  );

  const tiers = [
    {
      name: 'Sandbox',
      subtitle: 'Free forever for testing & prototyping.',
      price: currency === 'USD' ? '$0' : '₦0',
      period: '/mo',
      highlighted: false,
      ctaLabel: 'Start Free',
      ctaHref: APP_LINKS.signup,
      features: [
        '50 analyses/mo',
        '200 stored objects',
        'All 5 industry presets',
        'ODIN chat & semantic search',
        '100 API calls/mo',
      ],
    },
    {
      name: 'Pro',
      badge: 'Most Popular',
      subtitle: 'For teams running audits and agent workflows.',
      price: proPrice,
      period: '/mo',
      highlighted: true,
      ctaLabel: 'Upgrade to Pro',
      ctaHref: APP_LINKS.billing,
      features: [
        '500 analyses/mo & 5,000 objects',
        'Unbranded PDF & Excel exports',
        'Shareable /r/:slug report links',
        'Batch uploads (up to 30 files)',
        '5 Watch Rules & signed webhooks',
        '2,000 API calls/mo, BYOK + MCP Server',
      ],
    },
    {
      name: 'Business',
      subtitle: 'Unlimited scale and custom client branding.',
      price: businessPrice,
      period: '/mo',
      highlighted: false,
      ctaLabel: 'Upgrade to Business',
      ctaHref: APP_LINKS.billing,
      features: [
        'Unlimited analyses, objects & Watch Rules',
        'Custom organization branding on PDFs',
        'Priority async video queue',
        'Multi-provider BYOK vault & MCP Server',
        'Dedicated onboarding support',
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="py-20 md:py-28 px-4 sm:px-6 bg-white border-t border-[#E4E4E7]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header + Clean Toggles */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] mb-3">
              Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
              Simple, transparent plans
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Start free and scale with predictable monthly plans or non-expiring credit packs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Monthly / Annual (-20%) Toggle */}
            <div
              className="inline-flex bg-[#F4F4F5] p-1 rounded-lg border border-[#E4E4E7]"
              role="group"
              aria-label="Billing interval"
            >
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                  !annual
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                  annual
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Annual <span className="text-[#1E8E3E] font-semibold">-20%</span>
              </button>
            </div>

            {/* USD / NGN Toggle */}
            <div
              className="inline-flex bg-[#F4F4F5] p-1 rounded-lg border border-[#E4E4E7]"
              role="group"
              aria-label="Currency"
            >
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                  currency === 'USD'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('NGN')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                  currency === 'NGN'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                NGN (₦)
              </button>
            </div>
          </div>
        </div>

        {/* 3 Clean Subscription Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
                tier.highlighted
                  ? 'bg-white border-2 border-[#34A853] shadow-sm'
                  : 'bg-[#F8F9FA] border border-[#E4E4E7] hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span className="text-xs font-semibold text-[#1E8E3E] bg-[#34A853]/10 px-2.5 py-0.5 rounded-md">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 mb-6">{tier.subtitle}</p>

                <div className="mb-6 pb-6 border-b border-[#E4E4E7] tabular-nums">
                  <span className="font-display text-4xl font-bold text-[#0F172A]">
                    {tier.price}
                  </span>
                  <span className="text-sm text-slate-500 ml-1">{tier.period}</span>
                  {annual && tier.name !== 'Sandbox' && (
                    <p className="text-xs text-[#1E8E3E] font-medium mt-1">
                      Billed annually (save 20%)
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <svg
                        className="w-4 h-4 text-[#1E8E3E] mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.4"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={tier.ctaHref}
                className={`w-full inline-flex items-center justify-center py-3 px-4 rounded-xl text-sm font-semibold transition-colors duration-150 ${
                  tier.highlighted
                    ? 'bg-[#34A853] text-white hover:bg-[#1E8E3E]'
                    : 'bg-white border border-[#E4E4E7] text-[#0F172A] hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A]'
                }`}
              >
                {tier.ctaLabel}
              </a>
            </div>
          ))}
        </div>

        {/* Compact Horizontal Prepaid Audit Credit Packs Strip */}
        <div className="mt-8 bg-[#F8F9FA] border border-[#E4E4E7] rounded-2xl px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-[#0F172A]">
              Prepaid Audit Credit Packs{' '}
              <span className="font-normal text-slate-500">— credits never expire</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Pay globally with Stripe (USD) or locally with Paystack (NGN/cards).{' '}
              <a
                href={APP_LINKS.pricing}
                className="font-semibold text-[#1E8E3E] hover:text-[#166d2e] transition-colors"
              >
                Full plan details →
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <a
              href={APP_LINKS.billing}
              className="inline-flex items-center gap-2 bg-white border border-[#E4E4E7] hover:border-slate-300 rounded-xl px-4 py-2.5 text-sm transition-colors duration-150"
            >
              <span className="font-semibold text-[#0F172A]">Audit Pack 100</span>
              <span className="text-slate-500">·</span>
              <span className="font-mono font-semibold text-[#1E8E3E]">{pack100Price}</span>
            </a>

            <a
              href={APP_LINKS.billing}
              className="inline-flex items-center gap-2 bg-white border border-[#E4E4E7] hover:border-slate-300 rounded-xl px-4 py-2.5 text-sm transition-colors duration-150"
            >
              <span className="font-semibold text-[#0F172A]">Studio Pack 350</span>
              <span className="text-slate-500">·</span>
              <span className="font-mono font-semibold text-[#1E8E3E]">{pack350Price}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
