import React from 'react';
import { siteConfig } from '../config/siteConfig';

export const FooterSection: React.FC = () => {
  return (
    <footer
      id="footer"
      className="relative min-h-[78vh] w-full overflow-hidden bg-[#0e1116] text-white flex flex-col justify-between"
      aria-label="WoA Studio Architectures Footer"
    >
      {/* Background Twilight Architecture Photograph */}
      <img
        src={siteConfig.footer.houseImage}
        alt={siteConfig.footer.houseImageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/80" />

      {/* Top Info Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pt-10 sm:px-8 sm:pt-14 lg:px-10">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-12">
          {/* Original WoA Studio Logo Badge */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center justify-center rounded-2xl bg-white/95 px-4 py-2.5 shadow-md transition-transform hover:scale-105"
            >
              <img
                src={siteConfig.brand.logoPath}
                alt="WoA Studio Architectures"
                className="h-10 w-auto object-contain"
              />
            </a>
          </div>

          {/* Visit */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-util mb-3 text-[9.5px] uppercase text-white/55">
              VISIT
            </h3>
            <p className="font-mono-util text-[10px] leading-[1.7] uppercase text-white/90">
              {siteConfig.footer.visit[0]}
              <br />
              {siteConfig.footer.visit[1]}
              <br />
              {siteConfig.footer.visit[2]}
            </p>
          </div>

          {/* Talk */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-util mb-3 text-[9.5px] uppercase text-white/55">
              TALK
            </h3>
            <ul className="font-mono-util space-y-1.5 text-[10px] uppercase text-white/90">
              {siteConfig.footer.talk.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-util mb-3 text-[9.5px] uppercase text-white/55">
              EXPLORE
            </h3>
            <ul className="font-mono-util space-y-1 text-[10px] uppercase text-white/90">
              {siteConfig.nav.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-util mb-3 text-[9.5px] uppercase text-white/55">
              FOLLOW
            </h3>
            <ul className="font-mono-util space-y-1 text-[10px] uppercase text-white/90">
              {siteConfig.footer.follow.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Row + Giant Wordmark */}
      <div className="relative z-10 w-full pt-16">
        <div className="mx-auto mb-3 flex max-w-[1600px] flex-wrap items-center justify-between gap-2 px-4 font-mono-util text-[9.5px] uppercase text-white/80 sm:px-8 lg:px-10">
          <span>{siteConfig.brand.copyright}</span>
          <span>{siteConfig.brand.tagline}</span>
          <span>{siteConfig.brand.attribution}</span>
        </div>

        <div className="w-full overflow-hidden px-2 pb-1 text-center select-none">
          <div className="text-[clamp(2.5rem,14vw,14rem)] font-light leading-[0.82] tracking-[-0.04em] text-white uppercase">
            {siteConfig.brand.name}
          </div>
        </div>
      </div>
    </footer>
  );
};
