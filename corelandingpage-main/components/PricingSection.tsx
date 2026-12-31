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
      ctaLabel: 'Start free',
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
      badge: 'Most popular',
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
      className="bg-white py-24 md:py-36 px-4 sm:px-6 border-t border-black/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        {/* Spacious Header & Full-Pill Segmented Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#52525B] mb-3">
              Pricing
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl md:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.08] text-[#0B0D0F] mb-4">
              Simple, transparent plans
            </h2>
            <p className="text-base sm:text-[17px] leading-relaxed text-[#52525B]">
              Start free and scale with predictable monthly plans or non-expiring credit packs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Monthly / Annual (-20%) Segmented Pill */}
            <div
              className="inline-flex items-center rounded-full bg-[#F4F4F5] p-1"
              role="group"
              aria-label="Billing interval"
            >
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${
                  !annual
                    ? 'bg-white text-[#0B0D0F] shadow-sm'
                    : 'text-[#52525B] hover:text-[#0B0D0F]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${
                  annual
                    ? 'bg-white text-[#0B0D0F] shadow-sm'
                    : 'text-[#52525B] hover:text-[#0B0D0F]'
                }`}
              >
                Annual{' '}
                <span className="text-[#15803D] font-medium tabular-nums">-20%</span>
              </button>
            </div>

            {/* USD ($) / NGN (₦) Segmented Pill */}
            <div
              className="inline-flex items-center rounded-full bg-[#F4F4F5] p-1"
              role="group"
              aria-label="Currency"
            >
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${
                  currency === 'USD'
                    ? 'bg-white text-[#0B0D0F] shadow-sm'
                    : 'text-[#52525B] hover:text-[#0B0D0F]'
                }`}
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('NGN')}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${
                  currency === 'NGN'
                    ? 'bg-white text-[#0B0D0F] shadow-sm'
                    : 'text-[#52525B] hover:text-[#0B0D0F]'
                }`}
              >
                NGN (₦)
              </button>
            </div>
          </div>
        </div>

        {/* 3 Serene Subscription Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-[24px] p-8 sm:p-9 flex flex-col justify-between transition-colors duration-200 ${
                tier.highlighted
                  ? 'bg-white border border-[#0B0D0F] shadow-[0_2px_8px_rgba(0,0,0,0.03),0_16px_40px_rgba(0,0,0,0.04)]'
                  : 'bg-[#F7F7F8] border border-black/[0.06]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="font-sans text-xl font-medium tracking-[-0.02em] text-[#0B0D0F]">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span className="text-xs font-medium text-[#15803D] bg-[#15803D]/[0.08] rounded-full px-3 py-0.5">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#52525B] leading-relaxed mb-7 md:min-h-[44px]">
                  {tier.subtitle}
                </p>

                <div className="mb-7 pb-7 border-b border-black/[0.08] tabular-nums">
                  <div className="flex items-baseline">
                    <span className="font-sans text-[2.75rem] leading-none font-medium tracking-[-0.035em] text-[#0B0D0F]">
                      {tier.price}
                    </span>
                    <span className="text-sm text-[#52525B] ml-1.5">
                      {tier.period}
                    </span>
                  </div>
                  {annual && tier.name !== 'Sandbox' && (
                    <p className="text-xs font-medium text-[#15803D] mt-2.5">
                      Billed annually (save 20%)
                    </p>
                  )}
                </div>

                <ul className="space-y-3.5 mb-9">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-[#52525B] leading-relaxed tabular-nums"
                    >
                      <svg
                        className="w-4 h-4 text-[#0B0D0F] mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.8"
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
                className={`w-full inline-flex items-center justify-center rounded-full py-3 px-5 text-sm font-medium transition-colors duration-150 ${
                  tier.highlighted
                    ? 'bg-[#0B0D0F] text-white hover:bg-[#1E2329]'
                    : 'bg-white text-[#0B0D0F] border border-black/[0.12] hover:border-black/[0.28] hover:bg-[#FAFAFA]'
                }`}
              >
                {tier.ctaLabel}
              </a>
            </div>
          ))}
        </div>

        {/* Serene Horizontal Prepaid Audit Credit Packs Strip */}
        <div className="mt-8 rounded-[20px] bg-[#F7F7F8] border border-black/[0.06] px-6 sm:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-[15px] font-medium tracking-[-0.015em] text-[#0B0D0F]">
              Prepaid Audit Credit Packs{' '}
              <span className="font-normal text-[#52525B]">— credits never expire</span>
            </p>
            <p className="text-sm text-[#52525B] mt-1.5 leading-relaxed">
              Pay globally with Stripe (USD) or locally with Paystack (NGN/cards).{' '}
              <a
                href={APP_LINKS.pricing}
                className="font-medium text-[#0B0D0F] underline decoration-black/20 underline-offset-4 hover:decoration-[#0B0D0F] transition-colors duration-150"
              >
                Full plan details →
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <a
              href={APP_LINKS.billing}
              className="inline-flex items-center gap-2.5 rounded-full bg-white border border-black/[0.10] hover:border-black/[0.25] px-5 py-2.5 text-sm transition-colors duration-150"
            >
              <span className="font-medium text-[#0B0D0F]">Audit Pack 100</span>
              <span className="text-black/25">·</span>
              <span className="font-medium text-[#52525B]">{pack100Price}</span>
            </a>

            <a
              href={APP_LINKS.billing}
              className="inline-flex items-center gap-2.5 rounded-full bg-white border border-black/[0.10] hover:border-black/[0.25] px-5 py-2.5 text-sm transition-colors duration-150"
            >
              <span className="font-medium text-[#0B0D0F]">Studio Pack 350</span>
              <span className="text-black/25">·</span>
              <span className="font-medium text-[#52525B]">{pack350Price}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
