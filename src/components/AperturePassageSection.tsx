import React, { useRef } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useStickyScrollProgress } from '../hooks/useScrollProgress';

export const AperturePassageSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  // Under reduced motion, show the iconic 42.36s cropped STAY state
  const progress = useStickyScrollProgress(containerRef, 0.42);

  // Phase 1 (0 -> 0.55): Scale up BUILT TO STAY so STAY crops cleanly at edges
  const scalePhase = Math.min(1, progress / 0.55);
  const scale = 1 + scalePhase * 1.55;
  const translateY = -scalePhase * 12;

  // Phase 2 (0.52 -> 1.0): Expand A-aperture into full-bleed project-01 view
  const expandPhase = Math.max(0, Math.min(1, (progress - 0.52) / 0.48));

  // Interpolate triangle polygon -> full viewport rectangle
  const topLeftX = 50 - expandPhase * 50;
  const topRightX = 50 + expandPhase * 50;
  const clipPoly = `polygon(${topLeftX}% 0%, ${topRightX}% 0%, 100% 100%, 0% 100%)`;

  return (
    <section
      ref={containerRef}
      className="relative h-[230vh] bg-white"
      aria-label="Built To Stay Architectural Passage"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-white">
        {/* Expanding Full-Viewport Aperture Reveal Layer */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-150"
          style={{
            opacity: expandPhase > 0.02 ? 1 : 0,
            clipPath: clipPoly,
          }}
        >
          <img
            src={siteConfig.aperture.revealImage}
            alt={siteConfig.aperture.revealImageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Giant Typographic Passage */}
        <div
          className="relative z-10 flex w-full max-w-[1500px] flex-col items-center justify-center px-4 select-none will-change-transform"
          style={{
            transform: `translate3d(0, ${translateY}%, 0) scale(${scale})`,
            opacity: 1 - expandPhase * 0.85,
          }}
        >
          <div className="w-full text-left pl-[4%] sm:pl-[8%] text-[clamp(3.5rem,11.5vw,10.5rem)] font-light leading-[0.88] tracking-[-0.04em] text-[#1a1a1a]">
            {siteConfig.aperture.topWord}
          </div>

          <div className="mt-1 flex w-full items-center justify-end pr-[4%] sm:pr-[8%] text-[clamp(3.5rem,11.5vw,10.5rem)] font-light leading-[0.88] tracking-[-0.04em] text-[#1a1a1a]">
            <span>{siteConfig.aperture.bottomPrefix}</span>
            {/* A-shaped Architectural Image Aperture */}
            <span
              className="relative mx-[0.04em] inline-block h-[0.74em] w-[0.82em] align-baseline overflow-hidden"
              style={{
                clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
              }}
              aria-hidden="true"
            >
              <img
                src={siteConfig.aperture.revealImage}
                alt=""
                className="h-full w-full object-cover object-center scale-110"
              />
            </span>
            <span>{siteConfig.aperture.bottomSuffix}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
