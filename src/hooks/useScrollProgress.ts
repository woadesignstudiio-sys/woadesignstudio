import { useEffect, useState, type RefObject } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Computes deterministic, reversible scroll progress [0, 1] through a tall pinned section.
 * 0 = section top reaches viewport top
 * 1 = section bottom reaches viewport bottom
 */
export function useStickyScrollProgress(
  containerRef: RefObject<HTMLElement | null>,
  fallbackStatic = 0
): number {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(fallbackStatic);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(fallbackStatic);
      return;
    }

    let rafId = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef, reducedMotion, fallbackStatic]);

  return progress;
}

/**
 * Smoothed sticky scroll progress [0, 1] with exponential damping so wheel ticks
 * glide smoothly through pinned animations while remaining deterministic & reversible.
 */
export function useSmoothStickyScrollProgress(
  containerRef: RefObject<HTMLElement | null>,
  fallbackStatic = 0,
  damping = 0.08
): number {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(fallbackStatic);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(fallbackStatic);
      return;
    }

    let target = 0;
    let current = 0;
    let rafId = 0;
    let active = true;

    const readTarget = () => {
      const el = containerRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return 0;
      return Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    current = readTarget();
    target = current;
    setProgress(current);

    const tick = () => {
      if (!active) return;
      const diff = target - current;
      if (Math.abs(diff) > 0.00025) {
        current += diff * damping;
        setProgress(current);
        rafId = requestAnimationFrame(tick);
      } else if (current !== target) {
        current = target;
        setProgress(current);
        rafId = 0;
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      target = readTarget();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef, reducedMotion, fallbackStatic, damping]);

  return progress;
}

/**
 * Computes scroll progress [0, 1] as an element enters from bottom of viewport to center/top.
 */
export function useRevealProgress(
  ref: RefObject<HTMLElement | null>,
  startViewportRatio = 0.9,
  endViewportRatio = 0.35
): number {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const startY = vh * startViewportRatio;
      const endY = vh * endViewportRatio;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, startViewportRatio, endViewportRatio, reducedMotion]);

  return progress;
}

export function useInView(
  ref: RefObject<HTMLElement | null>,
  rootMargin = '200px'
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
