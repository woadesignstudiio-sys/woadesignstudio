import React, { useRef } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useRevealProgress } from '../hooks/useScrollProgress';

export const StatementSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useRevealProgress(ref, 0.85, 0.28);

  const lines = [
    {
      id: 'line1',
      content: (
        <>
          <span>WE PLAN</span>
          <Capsule img={siteConfig.statement.capsules[0]} />
        </>
      ),
    },
    {
      id: 'line2',
      content: (
        <>
          <span>BUILD</span>
          <Capsule img={siteConfig.statement.capsules[1]} />
          <span>AND KEEP</span>
        </>
      ),
    },
    {
      id: 'line3',
      content: (
        <>
          <span>EVERY BUILDING</span>
          <Capsule img={siteConfig.statement.capsules[2]} />
        </>
      ),
    },
    {
      id: 'line4',
      content: <span>THAT CARRIES OUR NAME</span>,
    },
  ];

  return (
    <section
      className="bg-white py-28 sm:py-36 lg:py-44"
      aria-label="Arva Domus Brand Statement"
    >
      <div ref={ref} className="mx-auto max-w-[1400px] px-4 text-center sm:px-8">
        <p className="flex flex-col items-center justify-center gap-1.5 text-[clamp(2rem,4.9vw,4.5rem)] font-light leading-[1.16] tracking-[-0.025em] uppercase sm:gap-2">
          {lines.map((line, i) => {
            const threshold = i / lines.length;
            const lit = progress > threshold * 0.72 + 0.12;
            return (
              <span
                key={line.id}
                className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-2 transition-colors duration-500 sm:gap-x-4 ${
                  lit ? 'text-[#111111]' : 'text-[#9ca3af]'
                }`}
              >
                {line.content}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
};

const Capsule: React.FC<{ img: { image: string; alt: string } }> = ({ img }) => (
  <span className="inline-block h-[0.78em] w-[2.1em] overflow-hidden rounded-full align-middle bg-[#e5e7eb] shadow-xs">
    <img
      src={img.image}
      alt={img.alt}
      loading="lazy"
      className="h-full w-full object-cover"
    />
  </span>
);
