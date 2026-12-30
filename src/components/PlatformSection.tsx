import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useRevealProgress } from '../hooks/useScrollProgress';

export const PlatformSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Matches reference default highlight on 2nd item
  const headingRef = useRef<HTMLDivElement>(null);
  const reveal = useRevealProgress(headingRef, 0.92, 0.3);

  const activeFeature = siteConfig.platform.features[activeIndex];

  return (
    <section
      id="platform"
      className="bg-white py-20 sm:py-28 lg:py-36"
      aria-label="Modern Real Estate Platform"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        {/* Scroll-revealed Staggered Editorial Statement */}
        <div ref={headingRef} className="mb-16 sm:mb-24 lg:mb-32">
          <h2 className="text-[clamp(1.65rem,3.6vw,3.45rem)] font-light leading-[1.15] tracking-[-0.025em] uppercase">
            {siteConfig.platform.lines.map((line, i) => {
              const threshold = i / siteConfig.platform.lines.length;
              const lineProgress = Math.max(0, Math.min(1, (reveal - threshold * 0.55) / 0.45));
              const isDark = lineProgress > 0.45;
              return (
                <span
                  key={line.text}
                  className={`block transition-colors duration-300 ${line.indent} ${
                    isDark ? 'text-[#111111]' : 'text-[#b4b4bb]'
                  }`}
                >
                  {line.text}
                </span>
              );
            })}
          </h2>
        </div>

        {/* 2-Column Interactive Feature Cards + Architectural Visual */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-stretch">
          <div className="flex flex-col gap-3.5 lg:col-span-5" role="tablist" aria-label="Platform capabilities">
            {siteConfig.platform.features.map((feature, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={feature.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6 ${
                    isActive
                      ? 'border-[#111111] bg-[#111111] text-white shadow-sm'
                      : 'border-black/10 bg-white text-[#111111] hover:border-black/35'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-4">
                    <div className="font-mono-util max-w-[230px] text-[10px] leading-[1.55] uppercase opacity-75">
                      {feature.description}
                    </div>
                    <div className="text-right text-lg font-light leading-tight tracking-[-0.01em] uppercase sm:text-xl">
                      {feature.title}
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isActive ? 'text-white' : 'text-[#111111]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#f3f4f6] sm:min-h-[420px] lg:col-span-7">
            {siteConfig.platform.features.map((feature, idx) => (
              <img
                key={feature.id}
                src={feature.image}
                alt={feature.imageAlt}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            ))}
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 font-mono-util text-[9.5px] uppercase text-[#111111] backdrop-blur-xs">
              {activeFeature.title}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
