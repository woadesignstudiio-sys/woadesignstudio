import React, { Suspense, lazy, useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import {
  useInView,
  usePrefersReducedMotion,
  useSmoothStickyScrollProgress,
} from '../hooks/useScrollProgress';

const LazySunStudyCanvas = lazy(() =>
  import('./SunStudyCanvas').then((m) => ({ default: m.SunStudyCanvas }))
);

function formatStudyTime(progress: number): string {
  // 05:30 (330m) -> 21:44 (1304m)
  const mins = Math.round(330 + progress * (1304 - 330));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export const SunStudy3DSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [staticStage, setStaticStage] = useState<'DRAWN' | 'BUILT' | 'HOME'>('HOME');
  const [webglError, setWebglError] = useState(false);

  const scrollProgress = useSmoothStickyScrollProgress(containerRef, 1, 0.085);
  const isNearViewport = useInView(containerRef, '500px');
  const isVisible = useInView(containerRef, '50px');

  const stageProgressMap = {
    DRAWN: 0.16,
    BUILT: 0.56,
    HOME: 1.0,
  };

  const progress = reducedMotion ? stageProgressMap[staticStage] : scrollProgress;

  const stageWord =
    progress < 0.28
      ? siteConfig.study.stages[0]
      : progress < 0.78
      ? siteConfig.study.stages[1]
      : siteConfig.study.stages[2];

  const isNight = progress > 0.8;
  const timeText = formatStudyTime(progress);

  // WebGL unavailable fallback
  if (webglError) {
    return (
      <section
        id="study"
        className="relative flex min-h-[80vh] w-full flex-col justify-between bg-[#131316] p-6 text-white sm:p-10"
        aria-label="Architectural Daylight Study Fallback"
      >
        <div className="flex items-start justify-between">
          <span className="font-mono-util rounded-full border border-white/25 px-3 py-1 text-[10px] uppercase">
            ARCHITECTURAL SUN STUDY — STATIC PREVIEW
          </span>
          <div className="text-right">
            <div className="text-4xl font-light tracking-tight">21:44</div>
            <div className="font-mono-util text-[10px] uppercase text-white/70">
              {siteConfig.study.dateLabel}
            </div>
          </div>
        </div>

        <div className="my-8 flex items-center justify-center">
          <img
            src={siteConfig.footer.houseImage}
            alt="Illuminated modern architectural study at night"
            className="max-h-[52vh] w-full max-w-4xl rounded-2xl object-cover shadow-2xl"
          />
        </div>

        <div className="flex items-end justify-between">
          <div className="text-5xl font-light tracking-tight sm:text-7xl">HOME</div>
          <div className="font-mono-util text-right text-[10px] uppercase text-white/70">
            <div>{siteConfig.study.coordinates[0]}</div>
            <div>{siteConfig.study.coordinates[1]}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="study"
      ref={containerRef}
      className={`relative ${reducedMotion ? 'h-screen' : 'h-[460vh]'}`}
      aria-label="Interactive 3D Architectural Sun Study"
    >
      <div
        className={`sticky top-0 h-[100svh] w-full overflow-hidden transition-colors duration-300 ${
          isNight ? 'bg-[#131316] text-white' : 'bg-[#fafafa] text-[#111111]'
        }`}
      >
        {/* Lazy-loaded Three.js Canvas */}
        {isNearViewport && (
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center font-mono-util text-xs uppercase opacity-50">
                LOADING 3D ARCHITECTURAL STUDY...
              </div>
            }
          >
            <LazySunStudyCanvas
              progress={progress}
              isVisible={isVisible}
              onWebGLError={() => setWebglError(true)}
            />
          </Suspense>
        )}

        {/* Dimension Callouts in DRAWN phase */}
        {progress > 0.08 && progress < 0.42 && (
          <div className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
            <span className="font-mono-util absolute top-[21%] left-1/2 -translate-x-1/2 text-[10px] text-[#52525b]">
              {siteConfig.study.dimensionWidth}
            </span>
            <span className="font-mono-util absolute top-[34%] left-[6%] text-[10px] text-[#52525b]">
              {siteConfig.study.dimensionHeight}
            </span>
          </div>
        )}

        {/* HUD Overlays */}
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1600px] flex-col justify-between p-5 sm:p-8 lg:p-10">
          {/* Top-Right Time Readout */}
          <div className="flex items-start justify-between">
            <div>
              {reducedMotion && (
                <div
                  className="pointer-events-auto inline-flex gap-1.5 rounded-full border border-current/20 p-1 backdrop-blur-xs"
                  role="group"
                  aria-label="Study stage selector"
                >
                  {siteConfig.study.stages.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStaticStage(st)}
                      className={`font-mono-util rounded-full px-3 py-1 text-[10px] uppercase transition-colors ${
                        staticStage === st
                          ? isNight
                            ? 'bg-white text-[#111111]'
                            : 'bg-[#111111] text-white'
                          : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="text-right">
              <div className="tabular-nums text-[clamp(2rem,4vw,3.5rem)] font-light leading-none tracking-[-0.02em]">
                {timeText}
              </div>
              <div className="font-mono-util mt-1 text-[9.5px] uppercase opacity-75">
                {siteConfig.study.dateLabel}
              </div>
            </div>
          </div>

          {/* Bottom Row: Oversized Stage Word Left + Coordinates Right */}
          <div className="flex items-end justify-between gap-4 pb-12 sm:pb-0">
            <div className="text-[clamp(2.5rem,10vw,7.5rem)] font-light leading-[0.85] tracking-[-0.04em] uppercase">
              {stageWord}
            </div>

            <div className="font-mono-util text-right text-[9.5px] leading-relaxed uppercase opacity-70">
              <div>{siteConfig.study.coordinates[0]}</div>
              <div>{siteConfig.study.coordinates[1]}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
