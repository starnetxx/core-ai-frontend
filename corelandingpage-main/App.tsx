import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroWorkbench } from './components/HeroWorkbench';
import { MetricsBar } from './components/MetricsBar';
import { PlatformBento } from './components/PlatformBento';
import { DeveloperCodeStrip } from './components/DeveloperCodeStrip';
import { SolutionsTabs } from './components/SolutionsTabs';
import { PricingSection } from './components/PricingSection';
import { FaqAccordion } from './components/FaqAccordion';
import { FooterSection } from './components/FooterSection';
import {
  BillingConfig,
  DEFAULT_BILLING_CONFIG,
  DEFAULT_MCP_INFO,
  DEFAULT_PRESETS,
  MarketplaceApp,
  McpInfoResponse,
  PresetConfig,
  PresetId,
} from './lib/coreConfig';
import {
  fetchBillingConfig,
  fetchMarketplaceApps,
  fetchMcpInfo,
  fetchPresets,
} from './lib/coreApi';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [billing, setBilling] = useState<BillingConfig>(DEFAULT_BILLING_CONFIG);
  const [presets, setPresets] = useState<Record<PresetId, PresetConfig>>(DEFAULT_PRESETS);
  const [mcpInfo, setMcpInfo] = useState<McpInfoResponse>(DEFAULT_MCP_INFO);
  const [marketplaceApps, setMarketplaceApps] = useState<MarketplaceApp[]>([]);

  // Sync Obsidian Dark / Crisp Daylight theme to <html> and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [theme]);

  // Hydrate live public API endpoints in parallel with graceful static fallbacks
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    Promise.all([
      fetchBillingConfig(signal),
      fetchPresets(signal),
      fetchMcpInfo(signal),
      fetchMarketplaceApps(signal),
    ]).then(([liveBilling, livePresets, liveMcp, liveApps]) => {
      if (signal.aborted) return;
      setBilling(liveBilling);
      setPresets(livePresets);
      setMcpInfo(liveMcp);
      setMarketplaceApps(liveApps);
    });

    return () => controller.abort();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)] transition-colors duration-200 relative">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <HeroWorkbench mcpInfo={mcpInfo} />
          <MetricsBar apps={marketplaceApps} />
          <PlatformBento />
          <DeveloperCodeStrip mcpInfo={mcpInfo} />
          <SolutionsTabs presets={presets} />
          <PricingSection billing={billing} />
          <FaqAccordion />
        </main>
        <FooterSection />
      </div>
    </MotionConfig>
  );
};

export default App;
