import React, { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { usePrefersReducedMotion } from '../hooks/useScrollProgress';

export const Preloader: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      return;
    }

    let rafId = 0;
    let startTime = performance.now();
    let windowLoaded = document.readyState === 'complete';

    const onLoad = () => {
      windowLoaded = true;
    };
    window.addEventListener('load', onLoad, { once: true });

    const tick = (now: number) => {
      const elapsed = now - startTime;
      // Smoothly advance up to 92% over 650ms, then finish to 100% once page is loaded
      const target = windowLoaded ? 100 : Math.min(92, (elapsed / 650) * 92);
      setProgress((prev) => {
        const next = prev + (target - prev) * 0.16;
        if (windowLoaded && next >= 99.2) {
          return 100;
        }
        return next;
      });

      if (windowLoaded && elapsed > 700) {
        setProgress(100);
        setTimeout(() => setExiting(true), 120);
        setTimeout(() => setDone(true), 620);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('load', onLoad);
    };
  }, [reducedMotion]);

  if (done) return null;

  const pct = Math.min(100, Math.round(progress));

  return (
    <div
      aria-label="Loading WoA Studio Architectures"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-white p-6 text-[#111111] transition-all duration-500 ease-out sm:p-10 ${
        exiting ? '-translate-y-4 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between font-mono-util text-[10px] uppercase text-[#6e6e73]">
        <span>{siteConfig.brand.fullName}</span>
        <span>{siteConfig.brand.meaning}</span>
      </div>

      {/* Center Original Logo + Progress Rule */}
      <div className="mx-auto flex w-full max-w-sm flex-col items-center">
        <img
          src={siteConfig.brand.logoPath}
          alt="WoA Studio Architectures"
          className="h-12 w-auto object-contain sm:h-16"
        />
        <div className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-black/10">
          <div
            className="h-full bg-[#146C43] transition-[width] duration-100 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-3 font-mono-util text-[9.5px] uppercase text-[#6e6e73]">
          {siteConfig.brand.tagline}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-end justify-between">
        <div className="font-mono-util text-[10px] uppercase text-[#6e6e73]">
          {siteConfig.study.coordinates[0]} · {siteConfig.study.coordinates[1]} · PALAKKAD
        </div>
        <div className="tabular-nums text-3xl font-light leading-none tracking-[-0.03em] text-[#111111] sm:text-4xl">
          {String(pct).padStart(2, '0')}%
        </div>
      </div>
    </div>
  );
};
