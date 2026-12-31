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
      className={`sticky top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl border-b transition-colors duration-200 ${
        isScrolled ? 'border-black/[0.07]' : 'border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0D0F]/20 rounded-md"
          aria-label="CORE Home"
        >
          <img
            src={blackLogo}
            alt="CORE"
            className="h-6 sm:h-[26px] w-auto object-contain"
          />
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={item.isPricing ? onPricingClick : undefined}
              className="text-[14px] font-normal text-[#52525B] hover:text-[#0B0D0F] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href={APP_LINKS.login}
            className="hidden sm:inline-flex items-center text-[14px] font-normal text-[#52525B] hover:text-[#0B0D0F] transition-colors duration-150"
          >
            Log in
          </a>
          <a
            href={APP_LINKS.signup}
            className="inline-flex items-center justify-center rounded-full bg-[#0B0D0F] text-white px-4 py-2 text-sm font-medium hover:bg-[#27272A] transition-colors duration-150"
          >
            Start free
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden p-2 -mr-2 rounded-full text-[#52525B] hover:text-[#0B0D0F] hover:bg-[#F4F4F5] transition-colors duration-150"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Airy Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-black/[0.07] px-5 pt-4 pb-6 shadow-[0_16px_40px_rgba(0,0,0,0.06)]">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  closeMenu();
                  if (item.isPricing) onPricingClick(e);
                }}
                className="py-2.5 text-[15px] font-normal text-[#52525B] hover:text-[#0B0D0F] transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 mt-3 border-t border-black/[0.07] flex flex-col gap-2.5">
              <a
                href={APP_LINKS.login}
                onClick={closeMenu}
                className="w-full text-center px-5 py-2.5 rounded-full border border-black/[0.12] bg-white text-sm font-medium text-[#0B0D0F] hover:bg-[#F7F7F8] transition-colors duration-150"
              >
                Log in
              </a>
              <a
                href={APP_LINKS.signup}
                onClick={closeMenu}
                className="w-full text-center px-5 py-2.5 rounded-full bg-[#0B0D0F] text-white text-sm font-medium hover:bg-[#1E2329] transition-colors duration-150"
              >
                Start free
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
