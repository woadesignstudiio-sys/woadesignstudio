import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HeaderProps {
  onOpenSignIn: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSignIn }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-40 w-full bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3.5 sm:px-8 lg:px-10">
        {/* Original WoA Studio Architectures Logo */}
        <a
          href="#top"
          aria-label="WoA Studio Architectures Home"
          className="group inline-flex items-center gap-3 rounded-sm transition-opacity hover:opacity-80"
        >
          <img
            src={siteConfig.brand.logoPath}
            alt="WoA Studio Architectures original logo"
            className="h-10 w-auto object-contain sm:h-14"
          />
        </a>

        {/* Desktop Slim Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-3 lg:flex xl:gap-5">
          {siteConfig.nav.map((item, idx) => (
            <React.Fragment key={item.label}>
              <a
                href={item.href}
                className="font-mono-util text-[11px] uppercase text-[#111111] transition-opacity hover:opacity-55"
              >
                {item.label}
              </a>
              {idx < siteConfig.nav.length - 1 && (
                <span aria-hidden="true" className="text-[11px] text-[#9ca3af] select-none">
                  →
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <a
            href="#study"
            aria-label="Jump to 3D Sun Study"
            title="Jump to 3D Sun Study"
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#111111] font-mono-util text-xs text-white transition-transform hover:scale-105 sm:inline-flex"
          >
            w
          </a>

          <button
            type="button"
            onClick={onOpenSignIn}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[#111111]/40 px-4 font-mono-util text-[11px] uppercase text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CONSULT</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/25 text-[#111111] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-black/10 bg-white px-5 py-4 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-3">
            {siteConfig.nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono-util block py-1.5 text-xs uppercase text-[#111111]"
                >
                  {item.label} →
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
