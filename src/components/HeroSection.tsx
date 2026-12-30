import React, { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { usePrefersReducedMotion } from '../hooks/useScrollProgress';

export const HeroSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 700));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  // 0 -> 1 over first 420px of scroll (matches 00:04 -> 00:08 reference hero expand)
  const expandT = reducedMotion ? 0 : Math.min(1, scrollY / 420);
  const titleOffset = reducedMotion ? 0 : scrollY * 0.16;
  const sideOffset = reducedMotion ? 0 : scrollY * 0.08;
  const radiusPx = Math.round(24 * (1 - expandT));
  const sideInsetPx = Math.round(28 * (1 - expandT));

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-2 pb-0 sm:pt-4"
      aria-label="WoA Studio Architectures Hero"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        {/* Top Editorial Grid: Left Intro + Center Staggered Display + Right Metrics */}
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
          {/* Left Column: Pill + Intro Copy (centered on mobile, left-aligned on md+) */}
          <div
            className="order-2 flex flex-col items-center text-center md:order-1 md:col-span-3 md:items-start md:pt-24 md:text-left lg:pt-28 will-change-transform"
            style={{ transform: `translate3d(0, -${sideOffset}px, 0)` }}
          >
            <span className="font-mono-util mb-4 inline-block rounded-full border border-[#111111]/45 px-3.5 py-1.5 text-[10px] uppercase text-[#111111]">
              {siteConfig.hero.pill}
            </span>
            <p className="font-mono-util max-w-[300px] text-[10px] leading-[1.65] uppercase text-[#111111]/85 md:max-w-[270px]">
              {siteConfig.hero.intro}
            </p>
          </div>

          {/* Center Column: Staggered Oversized WOA STUDIO (centered on mobile, staggered on md+) */}
          <div
            className="order-1 relative z-10 select-none text-center md:order-2 md:col-span-7 md:text-left will-change-transform"
            style={{ transform: `translate3d(0, -${titleOffset}px, 0)` }}
          >
            <h1 className="font-light tracking-[-0.04em] text-[#141414] leading-[0.86]">
              <span className="block text-[clamp(3.6rem,10.2vw,9.2rem)]">
                {siteConfig.brand.shortLines[0]}
              </span>
              <span className="block text-[clamp(3.6rem,10.2vw,9.2rem)] md:pl-[19%]">
                {siteConfig.brand.shortLines[1]}
              </span>
            </h1>
          </div>

          {/* Right Column: Concept Statistics (centered row on mobile, right-aligned stack on md+) */}
          <div
            className="order-3 flex flex-row justify-center gap-6 text-center md:col-span-2 md:flex-col md:items-end md:gap-6 md:pt-1 md:text-right will-change-transform"
            style={{ transform: `translate3d(0, -${sideOffset}px, 0)` }}
          >
            {siteConfig.hero.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="text-[clamp(1.85rem,3.1vw,2.85rem)] font-light leading-none tracking-[-0.03em] text-[#111111]">
                  {metric.value}
                </div>
                <div className="font-mono-util mt-1 text-[9.5px] uppercase text-[#6e6e73]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Registered 2D Layered Architectural Breakout (expands full-bleed on scroll) */}
      <div
        className="relative z-20 mx-auto max-w-[1640px] -mt-4 sm:-mt-10 md:-mt-14 lg:-mt-20 transition-[padding] duration-75"
        style={{
          paddingLeft: `${sideInsetPx}px`,
          paddingRight: `${sideInsetPx}px`,
        }}
      >
        <div className="relative mx-auto w-full aspect-[16/8.2] sm:aspect-[16/7.6]">
          {/* Base Landscape Layer: clipped cleanly at 18% top with dynamic rounded corners */}
          <div
            className="absolute inset-0 overflow-hidden bg-[#dbe7f2]"
            style={{
              clipPath: `inset(18% 0 0 0 round ${radiusPx}px ${radiusPx}px 0 0)`,
            }}
          >
            <img
              src={siteConfig.hero.landscapeImage}
              alt={siteConfig.hero.imageAlt}
              className="h-full w-full object-cover object-bottom"
              loading="eager"
            />

            {/* Bottom-left architectural caption */}
            <div className="pointer-events-none absolute bottom-4 left-4 z-30 flex items-end gap-3 sm:bottom-6 sm:left-6">
              <span className="font-mono-util inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/85 text-[9px] text-[#111111] backdrop-blur-xs">
                {siteConfig.hero.localeBadge}
              </span>
              <div className="font-mono-util text-[9px] leading-tight uppercase text-white drop-shadow-sm">
                <div>{siteConfig.hero.bottomLabel[0]}</div>
                <div>{siteConfig.hero.bottomLabel[1]}</div>
              </div>
            </div>
          </div>

          {/* Registered 2D Building Breakout Overlay: identical box & object-bottom, roof intrudes above 18% sky edge */}
          <img
            src={siteConfig.hero.buildingOverlayImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-bottom"
          />
        </div>
      </div>
    </section>
  );
};
