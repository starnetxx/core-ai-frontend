import React from 'react';
import { APP_LINKS } from '../lib/coreApi';

interface FooterProps {
  onContactClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onContactClick }) => {
  return (
    <footer className="bg-white border-t border-black/[0.08] pt-16 pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          <div className="lg:col-span-4 max-w-xs">
            <img
              src="https://i.ibb.co/0V8CCZQn/Whats-App-Image-2026-01-28-at-12-55-18-AM-removebg.png"
              alt="CORE Logo"
              className="h-6 w-auto object-contain"
            />
            <p className="text-sm text-[#52525B] leading-relaxed mt-4">
              Cognitive Objects Representation Engine. Persistent object memory, video audits, and self-aware reliability for vision systems and AI agents.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-10 lg:gap-12">
            <div>
              <p className="text-xs font-medium text-[#71717A] mb-4">
                Product
              </p>
              <ul className="space-y-3 text-[14px] text-[#52525B]">
                <li>
                  <a href="#sandbox" className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Sandbox
                  </a>
                </li>
                <li>
                  <a href="#platform" className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Platform
                  </a>
                </li>
                <li>
                  <a href="#solutions" className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.studio} className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Open Workspace
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.apps} className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Apps Showcase
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-[#71717A] mb-4">
                Developers
              </p>
              <ul className="space-y-3 text-[14px] text-[#52525B]">
                <li>
                  <a href="#developers" className="hover:text-[#0B0D0F] transition-colors duration-150">
                    API &amp; MCP Overview
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.docs} className="hover:text-[#0B0D0F] transition-colors duration-150">
                    API &amp; MCP Docs
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.developers} className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Developer Console
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.billing} className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Billing &amp; Credits
                  </a>
                </li>
                <li>
                  <a href={APP_LINKS.pricing} className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Standalone Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-[#71717A] mb-4">
                Company
              </p>
              <ul className="space-y-3 text-[14px] text-[#52525B]">
                <li>
                  <a href="#reliability" className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Self-Aware Reliability
                  </a>
                </li>
                <li>
                  <a href="#use-cases" className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Use Cases
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Technical Specs
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="hover:text-[#0B0D0F] transition-colors duration-150 text-left"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <a href={APP_LINKS.login} className="hover:text-[#0B0D0F] transition-colors duration-150">
                    Log in
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-black/[0.06] text-xs text-[#71717A]">
          <p>© 2026 CORE AI. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <a href={APP_LINKS.privacy} className="hover:text-[#0B0D0F] transition-colors duration-150">
              Privacy Policy
            </a>
            <a href={APP_LINKS.terms} className="hover:text-[#0B0D0F] transition-colors duration-150">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
