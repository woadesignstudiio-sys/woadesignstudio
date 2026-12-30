import React from 'react';
import { siteConfig } from '../config/siteConfig';

const staggerClasses = ['md:mt-16', 'md:mt-0', 'md:mt-6', 'md:mt-12'];

export const ReasonsSection: React.FC = () => {
  return (
    <section
      id="reasons"
      className="bg-white pt-10 pb-24 sm:pb-32 lg:pb-40"
      aria-label="Why Arva Domus"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        {/* Heading + Subcopy */}
        <div className="mb-14 max-w-[600px] sm:mb-20">
          <h2 className="text-[clamp(2.5rem,5.2vw,4.75rem)] font-light leading-[0.95] tracking-[-0.03em] text-[#111111] uppercase">
            <span className="block">{siteConfig.reasons.headingLines[0]}</span>
            <span className="block">{siteConfig.reasons.headingLines[1]}</span>
          </h2>
          <p className="font-mono-util mt-5 max-w-[360px] text-[10.5px] leading-[1.65] uppercase text-[#4b5563]">
            {siteConfig.reasons.subcopy}
          </p>
        </div>

        {/* 4 Staggered Reason Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {siteConfig.reasons.cards.map((card, idx) => (
            <article key={card.id} className={`flex flex-col ${staggerClasses[idx] ?? ''}`}>
              <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#f3f4f6]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <h3 className="mt-5 whitespace-pre-line text-xl font-light leading-[1.1] tracking-[-0.015em] text-[#111111] uppercase sm:text-2xl">
                {card.title}
              </h3>
              <p className="font-mono-util mt-3 text-[10px] leading-[1.65] uppercase text-[#6e6e73]">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
