import React, { useEffect, useState } from 'react';
import { APP_LINKS } from '../lib/coreApi';

interface NavbarProps {
  isScrolled: boolean;
  onPricingClick: (e: React.MouseEvent) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isScrolled, onPricingClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const blackLogo =
    'https://i.ibb.co/0V8CCZQn/Whats-App-Image-2026-01-28-at-12-55-18-AM-removebg.png';

  const navLinks = [
    { label: 'Sandbox', href: '#sandbox', external: false },
    { label: 'Platform', href: '#platform', external: false },
    { label: 'Solutions', href: '#solutions', external: false },
    { label: 'Pricing', href: '#pricing', external: false, isPricing: true },
    { label: 'API & MCP', href: APP_LINKS.docs, external: true },
  ];

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E4E4E7] shadow-[0_1px_3px_rgba(15,23,42,0.04)]'
          : 'bg-white/90 backdrop-blur-md border-b border-[#E4E4E7]/70'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 shrink-0 focus:outline-none"
          aria-label="CORE Home"
        >
          <img
            src={blackLogo}
            alt="CORE"
            className="h-6 sm:h-7 w-auto object-contain"
          />
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={item.isPricing ? onPricingClick : undefined}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-[#F4F4F5] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={APP_LINKS.login}
            className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-[#F4F4F5] transition-colors duration-150"
          >
            Log in
          </a>
          <a
            href={APP_LINKS.signup}
            className="inline-flex items-center gap-1.5 bg-[#0F172A] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors duration-150"
          >
            <span>Start Free</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-[#F4F4F5] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Clean Mobile Dropdown Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#E4E4E7] px-4 pt-3 pb-5 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  closeMenu();
                  if (item.isPricing) onPricingClick(e);
                }}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0F172A] hover:bg-[#F8F9FA] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E4E4E7] flex flex-col gap-2">
              <a
                href={APP_LINKS.login}
                onClick={closeMenu}
                className="w-full text-center px-4 py-2.5 rounded-lg border border-[#E4E4E7] text-sm font-medium text-[#0F172A] hover:bg-[#F8F9FA]"
              >
                Log in
              </a>
              <a
                href={APP_LINKS.signup}
                onClick={closeMenu}
                className="w-full text-center px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-slate-800"
              >
                Start Free
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
