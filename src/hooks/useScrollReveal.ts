import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollRevealOptions {
  /** Selector for staggered child elements inside the container */
  selector?: string;
  /** Vertical slide-up distance in px */
  y?: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Stagger interval between elements in seconds */
  stagger?: number;
  /** ScrollTrigger start position */
  start?: string;
}

/**
 * Applies a unified GSAP ScrollTrigger staggered fade-in + slide-up "page reveal"
 * across all matching elements within a section container, respecting
 * prefers-reduced-motion and clearing transform/opacity after completion so
 * interactive 3D card hover effects remain unhindered.
 */
export function useSectionScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: ScrollRevealOptions = {}
) {
  const {
    selector = '[data-reveal]',
    y = 30,
    duration = 0.62,
    stagger = 0.07,
    start = 'top 93%',
  } = options;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(selector);
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        {
          y,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, el);

    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => ctx.revert();
  }, [containerRef, selector, y, duration, stagger, start]);
}
