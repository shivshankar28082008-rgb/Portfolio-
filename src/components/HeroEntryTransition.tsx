import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';

interface HeroEntryTransitionProps {
  /** Incremented whenever the Hero should execute a fresh blockbuster entrance (e.g., on curtain split). */
  triggerKey: number;
  /** True when the transition follows the 15-second cinematic intro split; false on direct page load. */
  isPostIntro?: boolean;
  children: ReactNode;
}

/**
 * Orchestrates a layered GSAP high-impact Hero entrance featuring:
 * 1. Shockwave scale rings + crimson horizon flare
 * 2. Kinetic text slam for the hero headline & metadata stagger
 * 3. Dramatic portrait image reveal & flanking glass callout lock-in
 */
export function HeroEntryTransition({
  triggerKey,
  isPostIntro = false,
  children,
}: HeroEntryTransitionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shockwaveOuterRef = useRef<HTMLDivElement | null>(null);
  const shockwaveInnerRef = useRef<HTMLDivElement | null>(null);
  const horizonFlashRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
      });

      // Layer 1: Explosive Shockwave Scale + Crimson Horizon Flash
      if (shockwaveOuterRef.current && shockwaveInnerRef.current && horizonFlashRef.current) {
        tl.fromTo(
          shockwaveOuterRef.current,
          { scale: 0.2, opacity: isPostIntro ? 0.92 : 0.65 },
          {
            scale: 2.35,
            opacity: 0,
            duration: 1.35,
            ease: 'power2.out',
          },
          0
        )
          .fromTo(
            shockwaveInnerRef.current,
            { scale: 0.14, opacity: isPostIntro ? 0.85 : 0.55 },
            {
              scale: 1.9,
              opacity: 0,
              duration: 1.1,
              ease: 'power2.out',
            },
            0.12
          )
          .fromTo(
            horizonFlashRef.current,
            { scaleX: 0.15, opacity: isPostIntro ? 0.95 : 0.6 },
            {
              scaleX: 1.25,
              opacity: 0,
              duration: 0.95,
              ease: 'power3.out',
            },
            0.04
          );
      }

      // Layer 2: Kinetic Headline Text Slam (TANNU KUMARI)
      tl.fromTo(
        '.hero-slam-title',
        {
          scale: isPostIntro ? 1.22 : 1.12,
          y: isPostIntro ? 32 : 22,
          opacity: 0,
          letterSpacing: '0.16em',
        },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          letterSpacing: '0.03em',
          duration: isPostIntro ? 0.85 : 0.72,
          ease: 'expo.out',
          clearProps: 'transform,opacity,letterSpacing',
        },
        0.08
      );

      // Layer 3: Portrait Image Reveal (Dramatic Zoom-Settle + Spotlight Lift)
      tl.fromTo(
        '.hero-portrait-reveal',
        {
          scale: isPostIntro ? 1.18 : 1.08,
          y: isPostIntro ? 42 : 24,
          opacity: 0,
        },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: isPostIntro ? 1.15 : 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.12
      );

      // Layer 4: Supporting Eyebrow, Metadata, CTA Strip & Continue Exploring Stagger
      tl.fromTo(
        '.hero-stagger',
        {
          y: isPostIntro ? 34 : 22,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: isPostIntro ? 0.78 : 0.65,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.2
      );

      // Layer 5: Flanking Dark Glass Callouts Slide-In
      tl.fromTo(
        '.hero-callout-reveal',
        {
          opacity: 0,
          scale: 0.88,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'back.out(1.4)',
          clearProps: 'opacity,scale',
        },
        0.42
      );
    }, root);

    return () => ctx.revert();
  }, [triggerKey, isPostIntro]);

  return (
    <div
      ref={containerRef}
      data-testid="hero-entry-transition"
      data-entry-trigger={triggerKey}
      className="relative"
    >
      {/* GSAP-Orchestrated Shockwave Scale & Crimson Horizon Flash Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
      >
        <div
          ref={shockwaveOuterRef}
          data-testid="hero-shockwave-ring"
          className="h-[340px] w-[340px] rounded-full border-2 border-[#E50914] opacity-0 shadow-[0_0_50px_rgba(229,9,20,0.65)] sm:h-[460px] sm:w-[460px]"
        />
        <div
          ref={shockwaveInnerRef}
          className="absolute h-[220px] w-[220px] rounded-full border border-white/75 opacity-0 sm:h-[310px] sm:w-[310px]"
        />
        <div
          ref={horizonFlashRef}
          className="absolute inset-x-0 top-[42%] h-[2px] bg-gradient-to-r from-transparent via-[#FF4754] to-transparent opacity-0 shadow-[0_0_28px_rgba(229,9,20,0.9)]"
        />
      </div>

      {children}
    </div>
  );
}
