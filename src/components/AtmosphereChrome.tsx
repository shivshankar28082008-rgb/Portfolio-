import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function AtmosphereChrome() {
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);

  // Subtle crimson cinema desktop cursor (fine pointer only, disabled on touch or reduced motion)
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    const ring = cursorRingRef.current;
    const dot = cursorDotRef.current;
    if (!ring || !dot) return;

    let visible = false;
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.3, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.3, ease: 'power3.out' });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power2.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power2.out' });

    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.25 });
      }
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, select, textarea'));
      gsap.to(ring, {
        scale: interactive ? 1.25 : 1,
        borderColor: interactive ? 'rgba(229, 9, 20, 0.7)' : 'rgba(255, 255, 255, 0.28)',
        duration: 0.18,
      });
    };

    const onLeave = () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRingRef}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 opacity-0 md:block"
        aria-hidden="true"
      />
      <div
        ref={cursorDotRef}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914] opacity-0 md:block"
        aria-hidden="true"
      />
    </>
  );
}
