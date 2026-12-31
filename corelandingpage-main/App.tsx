import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LivePhotoAudit } from './components/LivePhotoAudit';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { HowItWorks } from './components/HowItWorks';
import { SelfAwareReliability } from './components/SelfAwareReliability';
import { CapabilitiesStrip } from './components/CapabilitiesStrip';
import { Benefits } from './components/Benefits';
import { UseCases } from './components/UseCases';
import { DeveloperApiSection } from './components/DeveloperApiSection';
import { PromptMarketing } from './components/PromptMarketing';
import { PricingSection } from './components/PricingSection';
import { About } from './components/About';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { AuthPage } from './components/AuthPage';
import { DocsPage } from './components/DocsPage';
import { AdminDashboard } from './components/AdminDashboard';
import { PricingModal } from './components/PricingModal';
import { ContactModal } from './components/ContactModal';
import { supabase } from './lib/supabase';
import {
  APP_LINKS,
  APP_URL,
  BillingConfig,
  DEFAULT_BILLING_CONFIG,
  fetchBillingConfig,
  fetchMarketplaceApps,
  MarketplaceApp,
} from './lib/coreApi';

const EMBEDDED_APP_PREFIXES = [
  '/docs',
  '/login',
  '/app',
  '/pricing',
  '/apps',
  '/privacy',
  '/terms',
  '/r/',
] as const;

const isEmbeddedAppPath = (pathname: string): boolean =>
  EMBEDDED_APP_PREFIXES.some((prefix) =>
    prefix.endsWith('/') ? pathname.startsWith(prefix) : pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

const App: React.FC = () => {
  const currentPathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState<'landing' | 'auth' | 'docs' | 'admin'>('landing');
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [billing, setBilling] = useState<BillingConfig>(DEFAULT_BILLING_CONFIG);
  const [marketplaceApps, setMarketplaceApps] = useState<MarketplaceApp[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Check for admin view in hash
    if (window.location.hash === '#admin') {
      void checkAdminStatus();
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Silently hydrate live billing config and marketplace showcase
  useEffect(() => {
    if (isEmbeddedAppPath(currentPathname)) return;
    const controller = new AbortController();
    Promise.all([
      fetchBillingConfig(controller.signal),
      fetchMarketplaceApps(controller.signal),
    ]).then(([liveBilling, liveApps]) => {
      if (controller.signal.aborted) return;
      setBilling(liveBilling);
      setMarketplaceApps(liveApps);
    });
    return () => controller.abort();
  }, [currentPathname]);

  const checkAdminStatus = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .single();

      if (profile?.is_admin) {
        setView('admin');
      } else {
        setView('landing');
      }
    } else {
      setView('auth');
    }
  };

  const navigateToSignup = () => {
    window.location.href = APP_LINKS.signup;
  };

  const navigateToLanding = () => {
    setView('landing');
    window.scrollTo(0, 0);
  };

  const handlePricingClick = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    setShowContactModal(true);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setView('landing');
    window.location.hash = '';
  };

  if (isEmbeddedAppPath(currentPathname)) {
    const iframeSrc = `${APP_URL}${currentPathname}${window.location.search}${window.location.hash}`;
    return (
      <div className="w-screen h-screen overflow-hidden bg-white">
        <iframe
          src={iframeSrc}
          title="CORE Platform"
          allow="accelerometer; camera; microphone; clipboard-write"
          className="w-full h-full border-0 block"
        />
      </div>
    );
  }

  if (view === 'admin') {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  if (view === 'auth') {
    return <AuthPage onBack={navigateToLanding} />;
  }

  if (view === 'docs') {
    return <DocsPage onBack={navigateToLanding} onTryDemo={navigateToSignup} />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F172A] selection:bg-slate-200 selection:text-slate-900 relative">
        {/* Modals */}
        <PricingModal isOpen={showPricingModal} onClose={() => setShowPricingModal(false)} />
        <ContactModal isOpen={showContactModal} onClose={() => setShowContactModal(false)} />

        <Navbar isScrolled={scrolled} onPricingClick={handlePricingClick} />

        <main>
          <Hero onTryDemo={navigateToSignup} onPricingClick={handlePricingClick} />
          <LivePhotoAudit />
          <ProblemSolutionSection />
          <HowItWorks />
          <SelfAwareReliability />
          <CapabilitiesStrip apps={marketplaceApps} />
          <Benefits />
          <UseCases />
          <DeveloperApiSection />
          <PromptMarketing />
          <PricingSection billing={billing} />
          <About />
          <CTA onTryDemo={navigateToSignup} onContactClick={handleContactClick} />
        </main>

        <Footer onContactClick={handleContactClick} />
      </div>
    </MotionConfig>
  );
};

export default App;
