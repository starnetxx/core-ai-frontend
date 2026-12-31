import React, { useState } from 'react';
import { APP_LINKS } from '../lib/coreApi';

interface NavbarProps {
  isScrolled: boolean;
  onPricingClick: (e: React.MouseEvent) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isScrolled, onPricingClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMobileMenuOpen(false);

  const whiteLogo = 'https://i.ibb.co/xqrNnFJj/CORE-01.png';
  const blackLogo =
    'https://i.ibb.co/0V8CCZQn/Whats-App-Image-2026-01-28-at-12-55-18-AM-removebg.png';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 md:px-10 ${
          isScrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 rounded-full px-5 md:px-7 py-2.5 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-xl border border-[#E4E4E7] shadow-sm'
              : 'bg-slate-950/35 backdrop-blur-md border border-white/15'
          }`}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src={isScrolled ? blackLogo : whiteLogo}
              alt="CORE Logo"
              className="h-6 md:h-7 w-auto object-contain"
            />
          </a>

          <div
            className={`hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.14em] font-semibold transition-colors duration-200 ${
              isScrolled ? 'text-slate-600' : 'text-white/85'
            }`}
          >
            <a href="#sandbox" className="hover:text-[#34A853] transition-colors">
              Sandbox
            </a>
            <a href="#how-it-works" className="hover:text-[#34A853] transition-colors">
              Architecture
            </a>
            <a href="#reliability" className="hover:text-[#34A853] transition-colors">
              Reliability
            </a>
            <a href="#solutions" className="hover:text-[#34A853] transition-colors">
              Solutions
            </a>
            <a href="#developers" className="hover:text-[#34A853] transition-colors">
              Developers
            </a>
            <a
              href="#pricing"
              onClick={onPricingClick}
              className="hover:text-[#34A853] transition-colors"
            >
              Pricing
            </a>
            <a href={APP_LINKS.docs} className="hover:text-[#34A853] transition-colors">
              Docs
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={APP_LINKS.login}
              className={`hidden md:inline-flex px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors duration-150 ${
                isScrolled
                  ? 'text-slate-700 hover:text-[#0F172A] hover:bg-slate-100'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              Log in
            </a>
            <a
              href={APP_LINKS.signup}
              className="inline-flex items-center gap-2 bg-[#34A853] text-white px-5 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-semibold hover:bg-[#1E8E3E] transition-colors duration-150"
            >
              <span>Start Free</span>
            </a>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-label="Toggle Menu"
              className={`lg:hidden p-2 rounded-full transition-colors ${
                isScrolled
                  ? 'text-slate-900 hover:bg-slate-100'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[45] bg-white transition-opacity duration-200 lg:hidden flex flex-col items-center justify-center p-8 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-6 text-[#0F172A] text-base font-semibold uppercase tracking-[0.16em]">
          <a href="#sandbox" onClick={closeMenu} className="hover:text-[#1E8E3E] transition-colors">
            Sandbox
          </a>
          <a
            href="#how-it-works"
            onClick={closeMenu}
            className="hover:text-[#1E8E3E] transition-colors"
          >
            Architecture
          </a>
          <a
            href="#reliability"
            onClick={closeMenu}
            className="hover:text-[#1E8E3E] transition-colors"
          >
            Reliability
          </a>
          <a
            href="#solutions"
            onClick={closeMenu}
            className="hover:text-[#1E8E3E] transition-colors"
          >
            Solutions
          </a>
          <a
            href="#developers"
            onClick={closeMenu}
            className="hover:text-[#1E8E3E] transition-colors"
          >
            Developers
          </a>
          <a
            href="#pricing"
            onClick={(e) => {
              closeMenu();
              onPricingClick(e);
            }}
            className="hover:text-[#1E8E3E] transition-colors"
          >
            Pricing
          </a>
          <a href={APP_LINKS.docs} onClick={closeMenu} className="hover:text-[#1E8E3E] transition-colors">
            Docs
          </a>
          <div className="w-16 h-px bg-[#E4E4E7] my-1" />
          <a href={APP_LINKS.login} onClick={closeMenu} className="text-slate-600 hover:text-[#0F172A]">
            Log in
          </a>
          <a
            href={APP_LINKS.signup}
            onClick={closeMenu}
            className="mt-1 bg-[#34A853] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#1E8E3E] transition-colors"
          >
            Start Free
          </a>
        </div>
      </div>
    </>
  );
};
