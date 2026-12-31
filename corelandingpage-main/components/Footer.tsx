import React from 'react';
import { APP_LINKS } from '../lib/coreApi';

interface FooterProps {
  onContactClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onContactClick }) => {
  return (
    <footer className="py-16 md:py-20 px-4 sm:px-6 border-t border-[#E4E4E7] bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-14">
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://i.ibb.co/0V8CCZQn/Whats-App-Image-2026-01-28-at-12-55-18-AM-removebg.png"
                alt="CORE Logo"
                className="h-7 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Cognitive Objects Representation Engine. Persistent object memory, video audits, and self-aware reliability for vision systems and AI agents.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 md:gap-14 text-sm w-full md:w-auto">
            <div className="space-y-3.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F172A]">
                Product
              </p>
              <ul className="space-y-2.5 text-slate-500">
                <li>
                  <a href="#sandbox" className="hover:text-[#1E8E3E] transition-colors">
                    Sandbox
                  </a>
                </li>
                <li>
                  <a href="#platform" className="hover:text-[#1E8E3E] transition-colors">
                    Platform
                  </a>
                </li>
                <li>
                  <a href="#solutions" className="hover:text-[#1E8E3E] transition-colors">
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#1E8E3E] transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.studio} className="hover:text-[#1E8E3E] transition-colors">
                    Open Workspace
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.apps} className="hover:text-[#1E8E3E] transition-colors">
                    Apps Showcase
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F172A]">
                Developers
              </p>
              <ul className="space-y-2.5 text-slate-500">
                <li>
                  <a href="#developers" className="hover:text-[#1E8E3E] transition-colors">
                    API &amp; MCP Overview
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.docs} className="hover:text-[#1E8E3E] transition-colors">
                    API &amp; MCP Docs
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.developers} className="hover:text-[#1E8E3E] transition-colors">
                    Developer Console
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.billing} className="hover:text-[#1E8E3E] transition-colors">
                    Billing &amp; Credits
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.pricing} className="hover:text-[#1E8E3E] transition-colors">
                    Standalone Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F172A]">
                Company
              </p>
              <ul className="space-y-2.5 text-slate-500">
                <li>
                  <a href="#reliability" className="hover:text-[#1E8E3E] transition-colors">
                    Self-Aware Reliability
                  </a>
                </li>
                <li>
                  <a href="#use-cases" className="hover:text-[#1E8E3E] transition-colors">
                    Use Cases
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#1E8E3E] transition-colors">
                    Technical Specs
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="hover:text-[#1E8E3E] transition-colors"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <a href={APP_LINKS.login} className="hover:text-[#1E8E3E] transition-colors">
                    Log in
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[#E4E4E7] text-xs text-slate-500 gap-4 text-center md:text-left">
          <p>© 2026 CORE AI. All rights reserved.</p>
          <div className="flex gap-8">
            <a href={APP_LINKS.privacy} className="hover:text-[#0F172A] transition-colors">
              Privacy Policy
            </a>
            <a href={APP_LINKS.terms} className="hover:text-[#0F172A] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
