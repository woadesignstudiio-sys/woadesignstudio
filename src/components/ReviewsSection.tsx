import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const ReviewsSection: React.FC = () => {
  const items = siteConfig.reviews.highlights;
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const pageSize = isMobile ? 1 : 3;
  const totalPages = Math.ceil(items.length / pageSize);
  const [page, setPage] = useState(0);

  // Clamp page if viewport switches between mobile and desktop
  const safePage = Math.min(page, totalPages - 1);

  const prevPage = () => setPage((safePage - 1 + totalPages) % totalPages);
  const nextPage = () => setPage((safePage + 1) % totalPages);

  const visibleItems = items.slice(safePage * pageSize, safePage * pageSize + pageSize);

  return (
    <section
      id="reviews"
      className="border-t border-black/8 bg-white py-16 sm:py-24 lg:py-32"
      aria-label="Google Business Profile & Latest Client Reviews"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-util mb-4 inline-flex items-center gap-2 rounded-full border border-[#111111]/35 px-3.5 py-1.5 text-[10px] uppercase text-[#111111]">
              <GoogleMark />
              <span>{siteConfig.reviews.eyebrow}</span>
            </span>
            <h2 className="text-[clamp(2.2rem,5.2vw,4.75rem)] font-light leading-[0.95] tracking-[-0.03em] text-[#111111] uppercase">
              <span className="block">{siteConfig.reviews.headingLines[0]}</span>
              <span className="block">{siteConfig.reviews.headingLines[1]}</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end lg:text-right">
            <p className="font-mono-util max-w-[420px] text-[10.5px] leading-[1.65] uppercase text-[#6e6e73]">
              {siteConfig.reviews.subcopy}
            </p>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={siteConfig.reviews.googleProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 font-mono-util text-[10px] uppercase text-white transition-colors hover:bg-[#146C43] sm:w-auto"
              >
                <span>READ LATEST ON GOOGLE</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.reviews.googleProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#111111]/40 px-5 py-2.5 font-mono-util text-[10px] uppercase text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white sm:w-auto"
              >
                <span>LEAVE A REVIEW</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="font-mono-util text-[10px] uppercase text-[#6e6e73]">
            SHOWING {String(safePage * pageSize + 1).padStart(2, '0')}
            {pageSize > 1
              ? `–${String(Math.min((safePage + 1) * pageSize, items.length)).padStart(2, '0')}`
              : ''}{' '}
            OF {String(items.length).padStart(2, '0')} REVIEWS
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevPage}
              aria-label="Show previous reviews"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/25 text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextPage}
              aria-label="Show next reviews"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/25 text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Review Cards (1 per slide on mobile, 3 per slide on md+) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="flex min-h-[210px] flex-col justify-between rounded-3xl border border-black/10 bg-[#fafafa] p-5 transition-colors hover:border-black/25 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-util text-[9.5px] uppercase text-[#146C43]">
                    {item.tag}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#27272a]">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-6 flex items-end justify-between gap-2 border-t border-black/8 pt-4">
                <div>
                  <div className="font-mono-util text-[10px] uppercase text-[#111111]">
                    {item.author}
                  </div>
                  <div className="font-mono-util mt-0.5 text-[9px] uppercase text-[#6e6e73]">
                    {item.projectType}
                  </div>
                </div>
                <span className="font-mono-util shrink-0 text-[9px] uppercase text-[#6e6e73]">
                  {item.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const GoogleMark: React.FC = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.4 7.4 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3V6.6H1.3C.5 8.2 0 10.1 0 12s.5 3.8 1.3 5.4l4-3.1Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.4 0 3.3 2.6 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z"
    />
  </svg>
);
