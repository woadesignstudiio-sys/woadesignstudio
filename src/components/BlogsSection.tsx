import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, type BlogPost } from '../config/siteConfig';

interface BlogsSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

export const BlogsSection: React.FC<BlogsSectionProps> = ({ onSelectPost }) => {
  const [featured, ...secondary] = siteConfig.blogs.posts;

  return (
    <section
      id="blogs"
      className="border-t border-black/8 bg-white py-20 sm:py-28 lg:py-36"
      aria-label="WoA Studio Architectural & Interior Journal"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        {/* Editorial Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-util mb-4 inline-block rounded-full border border-[#111111]/35 px-3.5 py-1.5 text-[10px] uppercase text-[#111111]">
              {siteConfig.blogs.eyebrow}
            </span>
            <h2 className="text-[clamp(2.5rem,5.2vw,4.75rem)] font-light leading-[0.95] tracking-[-0.03em] text-[#111111] uppercase">
              <span className="block">{siteConfig.blogs.headingLines[0]}</span>
              <span className="block">{siteConfig.blogs.headingLines[1]}</span>
            </h2>
          </div>

          <p className="font-mono-util max-w-[400px] text-[10.5px] leading-[1.65] uppercase text-[#6e6e73]">
            {siteConfig.blogs.subcopy}
          </p>
        </div>

        {/* Asymmetric Editorial Grid: Featured Flagship Article + 2 Stacked Articles */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Featured Article (10 Bedroom Wall & Ceiling Colour Combinations) */}
          {featured && (
            <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-[#fafafa] transition-colors hover:border-black/30 lg:col-span-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#ececec]">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#111111] px-3 py-1 font-mono-util text-[9.5px] uppercase text-white">
                    {featured.date}
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 font-mono-util text-[9.5px] uppercase text-[#111111] backdrop-blur-xs">
                    {featured.readTime}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="font-mono-util text-[10px] uppercase text-[#146C43]">
                    {featured.category}
                  </div>
                  <h3 className="mt-2.5 text-[clamp(1.6rem,2.6vw,2.35rem)] font-light leading-[1.1] tracking-[-0.02em] text-[#111111]">
                    {featured.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4b5563]">
                    {featured.excerpt}
                  </p>

                  {/* Live Colour Swatch Preview Strip */}
                  {featured.colorPairs && (
                    <div className="mt-6">
                      <div className="font-mono-util mb-2 text-[9.5px] uppercase text-[#6e6e73]">
                        FEATURED WALL + CEILING PALETTES (10 COMBINATIONS INSIDE)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {featured.colorPairs.slice(0, 6).map((pair) => (
                          <div
                            key={pair.name}
                            title={`${pair.name}: ${pair.wallName} + ${pair.ceilingName}`}
                            className="flex items-center overflow-hidden rounded-full border border-black/15 bg-white p-0.5 shadow-2xs"
                          >
                            <span
                              className="h-5 w-5 rounded-full"
                              style={{ backgroundColor: pair.wallHex }}
                            />
                            <span
                              className="-ml-1.5 h-5 w-5 rounded-full border border-black/10"
                              style={{ backgroundColor: pair.ceilingHex }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-black/10 pt-5">
                  <span className="font-mono-util text-[10px] uppercase text-[#6e6e73]">
                    BY {siteConfig.brand.fullName}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPost(featured)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 font-mono-util text-[10px] uppercase text-white transition-colors hover:bg-[#146C43]"
                  >
                    <span>READ FULL GUIDE</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Editorial Articles */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondary.map((post) => (
              <article
                key={post.id}
                className="group flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-white p-5 transition-colors hover:border-black/30 sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row">
                  <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-[#f3f4f6] sm:w-40">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono-util text-[9.5px] uppercase text-[#6e6e73]">
                        <span>{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-light leading-snug tracking-[-0.015em] text-[#111111]">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#6e6e73]">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/8 pt-4">
                  <span className="font-mono-util text-[9.5px] uppercase text-[#6e6e73]">
                    {post.date}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPost(post)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/35 px-4 py-1.5 font-mono-util text-[10px] uppercase text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                  >
                    <span>READ ARTICLE</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
