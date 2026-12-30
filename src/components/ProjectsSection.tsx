import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, type ProjectRecord } from '../config/siteConfig';
import {
  usePrefersReducedMotion,
  useSmoothStickyScrollProgress,
} from '../hooks/useScrollProgress';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectRecord) => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const apertureRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const progress = useSmoothStickyScrollProgress(containerRef, 0.25, 0.065);

  const projects = siteConfig.projects;
  const total = projects.length;

  // Phase A (0.00 -> 0.22): BUILT WITH CRAFT zooms toward the A-aperture, then expands from its exact DOM rect
  const apertureEnd = 0.22;
  const apertureP = Math.min(1, progress / apertureEnd);
  const scalePhase = Math.min(1, apertureP / 0.58);
  const textScale = 1 + scalePhase * 1.55;

  const expandPhase = Math.max(0, Math.min(1, (apertureP - 0.52) / 0.48));

  // Measure the exact live screen-space triangle of the A in CRAFT
  let aTop = 50;
  let aBottom = 68;
  let aLeft = 72;
  let aRight = 84;
  if (typeof window !== 'undefined' && apertureRef.current) {
    const r = apertureRef.current.getBoundingClientRect();
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    aTop = (r.top / vh) * 100;
    aBottom = (r.bottom / vh) * 100;
    aLeft = (r.left / vw) * 100;
    aRight = (r.right / vw) * 100;
  }
  const aCenterX = (aLeft + aRight) / 2;

  const topLeftX = aCenterX + (0 - aCenterX) * expandPhase;
  const topRightX = aCenterX + (100 - aCenterX) * expandPhase;
  const topY = aTop * (1 - expandPhase);
  const botLeftX = aLeft * (1 - expandPhase);
  const botRightX = aRight + (100 - aRight) * expandPhase;
  const botY = aBottom + (100 - aBottom) * expandPhase;
  const clipPoly = `polygon(${topLeftX}% ${topY}%, ${topRightX}% ${topY}%, ${botRightX}% ${botY}%, ${botLeftX}% ${botY}%)`;

  // HUD for Project 01 fades in as soon as aperture opens past 65%
  const firstHudOpacity = Math.max(0, Math.min(1, (expandPhase - 0.55) / 0.4));

  // Phase B (0.22 -> 1.00): Dwell plateau on each project + smooth wipe between Projects 01 -> 04
  const projectsP = Math.max(0, Math.min(1, (progress - apertureEnd) / (1 - apertureEnd)));
  const activeIdx = Math.min(total - 1, Math.max(0, Math.round(projectsP * (total - 1))));

  const jumpToProject = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetProgress = apertureEnd + ((1 - apertureEnd) * idx) / (total - 1);
    const targetY = top + scrollable * targetProgress;
    window.scrollTo({ top: targetY, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  if (reducedMotion) {
    return (
      <section id="projects" className="bg-[#111111] text-white" aria-label="Featured Architectural Projects">
        {projects.map((project) => (
          <div
            key={project.id}
            className="relative min-h-[75vh] w-full overflow-hidden border-b border-white/10"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/25" />
            <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-[1600px] flex-col justify-end p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-[0.9] tracking-[-0.03em] uppercase">
                  <span className="block">{project.line1}</span>
                  <span className="block pl-[10%]">{project.line2}</span>
                </h2>
                <div className="flex flex-col items-start gap-4 md:items-end md:text-right">
                  <div>
                    <div className="text-4xl font-light leading-none">{project.statValue}</div>
                    <div className="font-mono-util mt-1 text-[10px] uppercase text-white/80">
                      {project.statLabel}
                    </div>
                  </div>
                  <div className="font-mono-util text-[10px] uppercase text-white/85">
                    <div>{project.location}</div>
                    <div>{project.status}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/60 px-4 py-2 font-mono-util text-[10px] uppercase text-white transition-colors hover:bg-white hover:text-[#111111]"
                  >
                    <span>VIEW PROJECT</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative h-[640vh] bg-white"
      aria-label="Built With Craft & Featured Projects"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">
        {/* Giant Typographic Passage (zooms toward the A-aperture and fades out as it expands) */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 select-none will-change-transform"
          style={{
            transformOrigin: '78% 60%',
            transform: `scale(${textScale})`,
            opacity: 1 - expandPhase * 0.9,
          }}
        >
          <div className="w-full max-w-[1500px] whitespace-nowrap text-left pl-[4%] sm:pl-[8%] text-[clamp(2.4rem,10.2vw,10rem)] font-light leading-[0.88] tracking-[-0.04em] text-[#1a1a1a]">
            {siteConfig.aperture.topWord}
          </div>

          <div className="mt-1 flex w-full max-w-[1500px] items-center justify-end whitespace-nowrap pr-[4%] sm:pr-[8%] text-[clamp(2.4rem,10.2vw,10rem)] font-light leading-[0.88] tracking-[-0.04em] text-[#1a1a1a]">
            <span>{siteConfig.aperture.bottomPrefix}</span>
            <span
              ref={apertureRef}
              className="relative mx-[0.04em] inline-block h-[0.74em] w-[0.82em] align-baseline overflow-hidden"
              style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }}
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

        {/* Stacked Project Layers (Project 01 reveals through expanding A-aperture) */}
        {projects.map((project, idx) => {
          let translatePct = 0;
          if (idx > 0) {
            const slotSize = 1 / (total - 1);
            const slotStart = (idx - 1) * slotSize;
            // Hold previous project for first 38% of slot, then wipe smoothly over remaining 62%
            const wipeStart = slotStart + slotSize * 0.38;
            const wipeEnd = slotStart + slotSize;
            const rawLocal = Math.max(0, Math.min(1, (projectsP - wipeStart) / (wipeEnd - wipeStart)));
            translatePct = (1 - easeInOutCubic(rawLocal)) * 100;
          }

          const isFirst = idx === 0;
          const layerStyle: React.CSSProperties = isFirst
            ? {
                zIndex: 20,
                opacity: expandPhase > 0.02 ? 1 : 0,
                clipPath: expandPhase < 0.999 ? clipPoly : undefined,
              }
            : {
                zIndex: 20 + idx,
                transform: `translate3d(0, ${translatePct}%, 0)`,
              };

          const hudOpacity = isFirst ? firstHudOpacity : 1;

          return (
            <article
              key={project.id}
              className="absolute inset-0 h-full w-full will-change-transform"
              style={layerStyle}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25" />

              {/* Project HUD */}
              <div
                className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between p-5 transition-opacity duration-150 sm:p-8 lg:p-10"
                style={{ opacity: hudOpacity }}
              >
                {/* Top-Right Project Index (matches reference: bright white active, muted others, no underline) */}
                <div className="flex justify-end">
                  <nav aria-label="Project index" className="flex flex-col items-end gap-1">
                    {projects.map((item, navIdx) => {
                      const isCurrent = navIdx === activeIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => jumpToProject(navIdx)}
                          className={`font-mono-util text-[10px] uppercase transition-opacity ${
                            isCurrent
                              ? 'text-white opacity-100'
                              : 'text-white/45 hover:text-white/85'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Bottom Row: Staggered 2-Line Title Left, Stats + Location + Outlined Pill Right */}
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                  <h2 className="text-[clamp(2.6rem,6.4vw,5.8rem)] font-light leading-[0.9] tracking-[-0.03em] text-white uppercase">
                    <span className="block">{project.line1}</span>
                    <span className="block pl-[10%] sm:pl-[14%]">{project.line2}</span>
                  </h2>

                  <div className="flex flex-col items-start gap-4 text-white md:items-end md:text-right">
                    <div>
                      <div className="text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-none tracking-[-0.02em]">
                        {project.statValue}
                      </div>
                      <div className="font-mono-util mt-1 text-[9.5px] uppercase text-white/80">
                        {project.statLabel}
                      </div>
                    </div>

                    <div className="font-mono-util text-[10px] leading-relaxed uppercase text-white/85">
                      <div>{project.location}</div>
                      <div>{project.status}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/60 px-4 py-2 font-mono-util text-[10px] uppercase text-white transition-colors hover:bg-white hover:text-[#111111]"
                    >
                      <span>VIEW PROJECT</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
