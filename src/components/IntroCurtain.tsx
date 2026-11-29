import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Code2, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  COMPANY_NAME,
  EDUCATION_INSTITUTION,
  EDUCATION_PROGRAM,
  EDUCATION_SHORT,
  FOUNDER_NAME,
  FOUNDER_TAGLINE,
  PORTRAIT_GALLERY,
  VERIFIED_PROJECTS,
} from '../data/portfolioData';
import {
  formatCinemaTimecode,
  getIntroActAtTime,
  getMontagePortraitIndex,
  INTRO_SEQUENCE_DURATION_MS,
  playCinemaEntrySoundtrack,
  type IntroActId,
} from '../utils/introSequence';

interface IntroCurtainProps {
  open: boolean;
  autoPlayOnOpen?: boolean;
  activePortraitIndex: number;
  onRevealStart?: () => void;
  onEnter: () => void;
}

const IDENTITY_SLIDES = [
  {
    eyebrow: 'A UNIGROVA ORIGINAL',
    headline: 'CHIEF EXECUTIVE OFFICER',
    sub: 'LEADING IDEAS · CREATING IMPACT',
  },
  {
    eyebrow: EDUCATION_INSTITUTION.toUpperCase(),
    headline: 'DIPLOMA IN CSE',
    sub: EDUCATION_PROGRAM.toUpperCase(),
  },
  {
    eyebrow: 'CREATIVE TECHNOLOGY',
    headline: 'HTML5 · CSS3 · JAVASCRIPT',
    sub: 'WEB DEVELOPMENT · CANVA · VIDEO EDITING',
  },
] as const;

const SPECTRAL_RIBBONS = [
  { left: '16%', width: '4px', color: '#E50914', delay: '0.02s' },
  { left: '24%', width: '10px', color: '#FF2A36', delay: '0.08s' },
  { left: '33%', width: '5px', color: '#FF7A45', delay: '0.12s' },
  { left: '42%', width: '14px', color: '#E50914', delay: '0.04s' },
  { left: '50%', width: '18px', color: '#FFFFFF', delay: '0.0s' },
  { left: '58%', width: '14px', color: '#E50914', delay: '0.05s' },
  { left: '67%', width: '6px', color: '#FF4B55', delay: '0.11s' },
  { left: '76%', width: '10px', color: '#B81D24', delay: '0.07s' },
  { left: '84%', width: '4px', color: '#FF8566', delay: '0.14s' },
] as const;

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: string;
  life: number;
  maxLife: number;
}

export function IntroCurtain({
  open,
  autoPlayOnOpen = false,
  activePortraitIndex,
  onRevealStart,
  onEnter,
}: IntroCurtainProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const soundCleanupRef = useRef<(() => void) | null>(null);
  const revealFiredRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const [phase, setPhase] = useState<'poster' | 'playing'>('poster');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const posterPortrait = PORTRAIT_GALLERY[activePortraitIndex] ?? PORTRAIT_GALLERY[0];

  const stopSequence = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (soundCleanupRef.current) {
      soundCleanupRef.current();
      soundCleanupRef.current = null;
    }
  }, []);

  const finishImmediately = useCallback(() => {
    stopSequence();
    onRevealStart?.();
    onEnter();
  }, [stopSequence, onRevealStart, onEnter]);

  const startBlockbusterSequence = useCallback(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      finishImmediately();
      return;
    }

    stopSequence();
    revealFiredRef.current = false;
    setElapsedMs(0);
    setPhase('playing');

    if (soundEnabled) {
      soundCleanupRef.current = playCinemaEntrySoundtrack();
    }

    startTimeRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;

      // Sync HeroEntryTransition GSAP shockwave/slam right as Act VI curtains blast open at 13.8s
      if (elapsed >= 13800 && !revealFiredRef.current) {
        revealFiredRef.current = true;
        onRevealStart?.();
      }

      if (elapsed >= INTRO_SEQUENCE_DURATION_MS) {
        setElapsedMs(INTRO_SEQUENCE_DURATION_MS);
        stopSequence();
        onEnter();
        return;
      }

      setElapsedMs(elapsed);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [finishImmediately, stopSequence, soundEnabled, onRevealStart, onEnter]);

  // Reset state & optionally auto-start 15s blockbuster show when launched from Hero "Play Intro"
  useEffect(() => {
    if (!open) {
      stopSequence();
      setPhase('poster');
      setElapsedMs(0);
      revealFiredRef.current = false;
      return;
    }

    if (autoPlayOnOpen) {
      startBlockbusterSequence();
    } else {
      setPhase('poster');
      setElapsedMs(0);
    }

    return () => {
      stopSequence();
    };
  }, [open, autoPlayOnOpen, startBlockbusterSequence, stopSequence]);

  // Keyboard shortcuts: Escape skips immediately, Enter triggers Play on poster
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishImmediately();
      } else if (e.key === 'Enter' && phase === 'poster') {
        startBlockbusterSequence();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, phase, finishImmediately, startBlockbusterSequence]);

  // Poster entrance GSAP animation
  useEffect(() => {
    if (!open || phase !== 'poster') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !overlayRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.intro-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
      gsap.fromTo(
        '.intro-portrait',
        { scale: 0.94, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [open, phase]);

  // High-impact 2D ember spark & shockwave canvas engine during the 15s sequence
  useEffect(() => {
    if (!open || phase !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: EmberParticle[] = [];
    const spawnBurst = (count: number, speedScale: number) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const palette = ['#E50914', '#FF3B47', '#FF8552', '#FFFFFF', '#FFB8A8'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = (2.2 + Math.random() * 8.5) * speedScale;
        particles.push({
          x: cx + (Math.random() - 0.5) * 32,
          y: cy + (Math.random() - 0.5) * 32,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.5 + Math.random() * 3.4,
          alpha: 0.95,
          hue: palette[i % palette.length],
          life: 0,
          maxLife: 40 + Math.random() * 48,
        });
      }
    };

    // Initial ignition burst
    spawnBurst(72, 1.15);
    const triggeredBeats = new Set<number>([0]);

    let animId = 0;
    const renderParticles = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx2d.clearRect(0, 0, w, h);

      const elapsed = performance.now() - startTimeRef.current;
      const beatTimes = [2400, 3400, 4400, 5400, 6500, 7600, 8700, 9800, 11800, 13800];
      for (const beat of beatTimes) {
        if (elapsed >= beat && !triggeredBeats.has(beat)) {
          triggeredBeats.add(beat);
          const isMajor = beat === 11800 || beat === 13800;
          spawnBurst(isMajor ? 78 : 42, isMajor ? 1.4 : 1.0);
        }
      }

      // Gentle ambient rising crimson sparks
      if (particles.length < 115 && Math.random() < 0.6) {
        particles.push({
          x: Math.random() * w,
          y: h + 10,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -(1.6 + Math.random() * 2.8),
          size: 1.2 + Math.random() * 2.4,
          alpha: 0.85,
          hue: Math.random() > 0.35 ? '#E50914' : '#FF9666',
          life: 0,
          maxLife: 70 + Math.random() * 50,
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy *= 0.975;
        p.life += 1;
        const ratio = 1 - p.life / p.maxLife;
        if (ratio <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx2d.globalAlpha = Math.max(0, ratio * p.alpha);
        ctx2d.fillStyle = p.hue;
        ctx2d.beginPath();
        ctx2d.arc(p.x, p.y, p.size * (0.45 + ratio * 0.65), 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.globalAlpha = 1;

      animId = requestAnimationFrame(renderParticles);
    };

    animId = requestAnimationFrame(renderParticles);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [open, phase]);

  if (!open) return null;

  const { act, actProgress, totalProgress } = getIntroActAtTime(elapsedMs);
  const activeActId: IntroActId = act.id;
  const montageIdx = getMontagePortraitIndex(elapsedMs, PORTRAIT_GALLERY.length);
  const montagePortrait = PORTRAIT_GALLERY[montageIdx] ?? PORTRAIT_GALLERY[0];

  // Identity slide index during Act II (2400ms -> 5400ms)
  const identitySlideIdx = Math.min(
    IDENTITY_SLIDES.length - 1,
    Math.floor(actProgress * IDENTITY_SLIDES.length)
  );
  const activeIdentitySlide = IDENTITY_SLIDES[identitySlideIdx];

  // Highlighted project index during Act IV (9800ms -> 11800ms)
  const originalsHighlightIdx = Math.min(
    VERIFIED_PROJECTS.length - 1,
    Math.floor(actProgress * VERIFIED_PROJECTS.length)
  );

  // Curtain split progress during Act VI (13800ms -> 15000ms)
  const isRevealing = phase === 'playing' && activeActId === 'reveal';
  const splitEase = isRevealing ? Math.pow(actProgress, 1.8) : 0;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${FOUNDER_NAME} — The Series Intro`}
      data-testid="cinema-intro-curtain"
      data-intro-phase={phase}
      data-intro-act={phase === 'playing' ? activeActId : 'poster'}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden text-center ${
        isRevealing ? 'pointer-events-none bg-transparent' : 'bg-[#07080C]'
      }`}
    >
      {/* ==================== POSTER STATE (INITIAL LANDING SCREEN) ==================== */}
      {phase === 'poster' && (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-6 py-8">
          {/* Dramatic Crimson Cinema Radial Spotlight Behind Portrait */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div
              className="absolute left-1/2 top-[56%] h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[660px] sm:w-[660px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(229,9,20,0.42) 0%, rgba(155,15,24,0.22) 42%, rgba(7,8,12,0) 72%)',
              }}
            />
          </div>

          {/* Top-Right Controls: Sound Toggle + SKIP INTRO */}
          <div className="absolute right-6 top-6 z-20 flex items-center gap-2.5 sm:right-10 sm:top-8">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? 'Mute intro audio' : 'Unmute intro audio'}
              title={soundEnabled ? 'Sound On' : 'Sound Off'}
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-md border border-white/20 bg-white/[0.04] text-white/80 transition-all hover:border-white/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={finishImmediately}
              className="inline-flex min-h-[38px] items-center justify-center rounded-md border border-white/20 bg-white/[0.04] px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-white/80 uppercase transition-all hover:border-white/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              Skip Intro
            </button>
          </div>

          {/* Center Cinema Poster Composition */}
          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
            <h1 className="intro-stagger font-cinema text-[clamp(3.6rem,11vw,7.4rem)] leading-[0.88] tracking-[0.06em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.75)]">
              {FOUNDER_NAME.toUpperCase()}
            </h1>

            <p className="intro-stagger mt-2 text-xs font-bold tracking-[0.46em] text-[#E50914] uppercase sm:text-sm">
              The Series
            </p>

            {/* Feathered Animated Portrait Rising Inside Crimson Spotlight */}
            <div className="intro-portrait anim-portrait-float relative mt-4 h-[320px] w-[300px] sm:h-[390px] sm:w-[360px]">
              <img
                src={posterPortrait.src}
                alt={`${FOUNDER_NAME} — CEO of ${COMPANY_NAME}`}
                referrerPolicy="no-referrer"
                className="portrait-cinema-mask h-full w-full object-cover contrast-[1.03] brightness-[0.96]"
                style={{ objectPosition: posterPortrait.objectPosition }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 64% 68% at 50% 44%, transparent 40%, rgba(7,8,12,0.55) 70%, #07080C 92%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080C] via-[#07080C]/80 to-transparent"
              />
            </div>

            {/* Subtitle & Luminous PLAY CTA directly overlapping bottom portrait vignette */}
            <div className="intro-stagger relative -mt-10 flex flex-col items-center">
              <p className="text-[11px] font-semibold tracking-[0.26em] text-white/80 uppercase sm:text-xs">
                CEO of {COMPANY_NAME} · {EDUCATION_SHORT} · Web Dev · Canva · Video
              </p>

              <button
                type="button"
                onClick={startBlockbusterSequence}
                className="cinema-play-glow group mt-5 inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-white px-10 py-3 text-xs font-extrabold tracking-[0.22em] text-[#08090D] uppercase transition-all duration-200 hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080C]"
              >
                <Play className="h-4 w-4 fill-current transition-transform duration-200 group-hover:scale-110" />
                Play
              </button>
              <span className="mt-2.5 font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase">
                15-Second Cinematic Entry
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PLAYING STATE (15-SECOND DHAMAKEDAAR ENTRY) ==================== */}
      {phase === 'playing' && (
        <div className="relative h-full w-full overflow-hidden">
          {/* Split-Curtain Top Half Backdrop (blasts UP during Act VI reveal!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#050609]"
            style={{
              transform: `translate3d(0, ${-splitEase * 105}%, 0)`,
              borderBottom: isRevealing ? '2px solid rgba(229,9,20,0.9)' : 'none',
              boxShadow: isRevealing ? '0 0 40px rgba(229,9,20,0.8)' : 'none',
            }}
          />

          {/* Split-Curtain Bottom Half Backdrop (blasts DOWN during Act VI reveal!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#050609]"
            style={{
              transform: `translate3d(0, ${splitEase * 105}%, 0)`,
              borderTop: isRevealing ? '2px solid rgba(229,9,20,0.9)' : 'none',
              boxShadow: isRevealing ? '0 0 40px rgba(229,9,20,0.8)' : 'none',
            }}
          />

          {/* Centered Dynamic Crimson Atmospheric Pulse Behind Acts */}
          {!isRevealing && (
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <div
                className="h-[680px] w-[680px] rounded-full blur-3xl transition-transform duration-300 sm:h-[780px] sm:w-[780px]"
                style={{
                  transform: `scale(${0.92 + Math.sin(totalProgress * Math.PI * 8) * 0.14})`,
                  background:
                    activeActId === 'finale'
                      ? 'radial-gradient(circle, rgba(229,9,20,0.62) 0%, rgba(255,90,60,0.25) 38%, rgba(5,6,9,0) 72%)'
                      : 'radial-gradient(circle, rgba(229,9,20,0.46) 0%, rgba(160,12,24,0.2) 44%, rgba(5,6,9,0) 74%)',
                }}
              />
            </div>
          )}

          {/* Live 2D Ember Sparks & Shockwave Burst Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          />

          {/* Top & Bottom Widescreen Cinema Letterbox Bars */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-12 bg-black sm:h-16"
            style={{ transform: `translate3d(0, ${-splitEase * 110}%, 0)` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-14 bg-black sm:h-16"
            style={{ transform: `translate3d(0, ${splitEase * 110}%, 0)` }}
          />

          {/* Top HUD: Act Badge + Skip Intro */}
          <div
            className="pointer-events-auto absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-3 sm:px-10 sm:py-4"
            style={{ opacity: isRevealing ? Math.max(0, 1 - splitEase * 2) : 1 }}
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#E50914] shadow-[0_0_12px_#E50914]" />
              <span className="font-mono text-[11px] font-bold tracking-[0.26em] text-white/80 uppercase">
                {act.label}
              </span>
            </div>

            <button
              type="button"
              onClick={finishImmediately}
              className="inline-flex min-h-[34px] items-center justify-center rounded-md border border-white/25 bg-black/60 px-4 py-1 text-[11px] font-semibold tracking-[0.22em] text-white/85 uppercase backdrop-blur-sm transition-all hover:border-[#E50914] hover:bg-[#E50914]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              Skip Intro
            </button>
          </div>

          {/* ==================== ACT I (0.0s – 2.4s): GIANT CRIMSON "T" IGNITION ==================== */}
          {activeActId === 'ignition' && (
            <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6">
              {/* Expanding Crimson Shockwave Rings */}
              <div
                aria-hidden="true"
                className="anim-cinema-shockwave pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 rounded-full border-2 border-[#E50914]"
              />
              <div
                aria-hidden="true"
                className="anim-cinema-shockwave pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 rounded-full border border-white/80"
                style={{ animationDelay: '0.24s' }}
              />
              <div
                aria-hidden="true"
                className="anim-cinema-shockwave pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 rounded-full border border-[#FF6B73]/70"
                style={{ animationDelay: '0.62s' }}
              />

              {/* Netflix-Inspired Spectral Vertical Light Ribbons */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                {SPECTRAL_RIBBONS.map((ribbon) => (
                  <span
                    key={ribbon.left}
                    className="anim-cinema-ribbon absolute bottom-0 top-0 origin-bottom blur-[1px]"
                    style={{
                      left: ribbon.left,
                      width: ribbon.width,
                      background: `linear-gradient(180deg, transparent 0%, ${ribbon.color} 45%, #FFFFFF 65%, transparent 100%)`,
                      animationDelay: ribbon.delay,
                      animationDuration: '2.1s',
                    }}
                  />
                ))}
              </div>

              {/* Giant Monogram "T" Slam */}
              <div
                className="relative flex flex-col items-center"
                style={{
                  transform: `scale(${1 + actProgress * 0.24})`,
                  transition: 'transform 80ms linear',
                }}
              >
                <span
                  className="anim-cinema-slam font-cinema select-none text-[clamp(10rem,28vw,19rem)] leading-[0.8] text-[#E50914]"
                  style={{
                    textShadow:
                      '0 0 42px rgba(229,9,20,0.85), 0 0 110px rgba(229,9,20,0.55), 0 16px 40px rgba(0,0,0,0.9)',
                  }}
                >
                  T
                </span>
                <p className="mt-2 font-mono text-xs font-bold tracking-[0.55em] text-white/90 uppercase sm:text-sm">
                  T · SERIES ORIGINAL
                </p>
              </div>
            </div>
          )}

          {/* ==================== ACT II (2.4s – 5.4s): CEO, LPU DIPLOMA CSE & CRAFT ==================== */}
          {activeActId === 'identity' && (
            <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6">
              {/* Crimson Horizontal Laser Flare */}
              <div
                key={`laser-${identitySlideIdx}`}
                aria-hidden="true"
                className="anim-cinema-laser pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#FF3B47] to-transparent shadow-[0_0_24px_#E50914]"
              />

              <div
                key={`slide-${identitySlideIdx}`}
                className="anim-cinema-slam flex max-w-5xl flex-col items-center"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E50914]/50 bg-[#E50914]/15 px-4 py-1 text-[11px] font-bold tracking-[0.34em] text-[#FF7D85] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#E50914]" />
                  {activeIdentitySlide.eyebrow}
                </span>

                <h2
                  className="mt-5 font-cinema text-[clamp(3.2rem,9.5vw,7.4rem)] leading-[0.92] tracking-[0.06em] text-white"
                  style={{
                    textShadow: '0 0 45px rgba(229,9,20,0.45), 0 14px 36px rgba(0,0,0,0.9)',
                  }}
                >
                  {activeIdentitySlide.headline}
                </h2>

                <p className="mt-4 font-mono text-xs font-semibold tracking-[0.32em] text-white/75 uppercase sm:text-sm">
                  {activeIdentitySlide.sub}
                </p>
              </div>
            </div>
          )}

          {/* ==================== ACT III (5.4s – 9.8s): 4-PORTRAIT CINEMATIC MONTAGE ==================== */}
          {activeActId === 'montage' && (
            <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6">
              {/* Rapid Crimson Rim Shockwave on Each Photo Cut */}
              <div
                key={`pulse-${montagePortrait.id}`}
                aria-hidden="true"
                className="anim-cinema-shockwave pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 rounded-full border border-[#E50914]/70"
              />

              <div
                key={montagePortrait.id}
                className="anim-cinema-kenburns relative flex flex-col items-center"
              >
                <div className="relative h-[340px] w-[320px] sm:h-[430px] sm:w-[400px]">
                  <img
                    src={montagePortrait.src}
                    alt={`${FOUNDER_NAME} — ${montagePortrait.label}`}
                    referrerPolicy="no-referrer"
                    className="portrait-cinema-mask h-full w-full object-cover contrast-[1.06] brightness-[0.98]"
                    style={{ objectPosition: montagePortrait.objectPosition }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 64% 68% at 50% 44%, transparent 38%, rgba(5,6,9,0.58) 70%, #050609 92%)',
                    }}
                  />
                </div>

                {/* Dramatic Montage Frame Label + Frame Counter */}
                <div className="-mt-8 flex flex-col items-center">
                  <p className="font-cinema text-3xl tracking-[0.16em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] sm:text-4xl">
                    {montagePortrait.label.toUpperCase()}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold tracking-[0.34em] text-[#FF6B73] uppercase">
                    FRAME 0{montageIdx + 1} / 0{PORTRAIT_GALLERY.length} · {COMPANY_NAME.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ==================== ACT IV (9.8s – 11.8s): VERIFIED ORIGINALS SPOTLIGHT ==================== */}
          {activeActId === 'originals' && (
            <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6">
              <div
                aria-hidden="true"
                className="anim-cinema-laser pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#E50914] to-transparent shadow-[0_0_24px_#E50914]"
              />

              <div className="anim-cinema-slam w-full max-w-4xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E50914]/50 bg-[#E50914]/15 px-4 py-1 text-[11px] font-bold tracking-[0.34em] text-[#FF7D85] uppercase">
                  <Code2 className="h-3.5 w-3.5 text-[#E50914]" />
                  {EDUCATION_SHORT.toUpperCase()} · VERIFIED ORIGINALS
                </span>

                <h2 className="mt-4 font-cinema text-[clamp(2.8rem,7.2vw,5.4rem)] leading-[0.92] tracking-[0.06em] text-white">
                  BUILT TO SOLVE. <span className="text-[#E50914]">READY TO LAUNCH.</span>
                </h2>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {VERIFIED_PROJECTS.map((project, idx) => {
                    const active = idx === originalsHighlightIdx;
                    return (
                      <div
                        key={project.id}
                        className={`rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                          active
                            ? 'scale-[1.03] border-[#E50914] bg-[#E50914]/18 shadow-[0_0_30px_rgba(229,9,20,0.35)]'
                            : 'border-white/12 bg-white/[0.03] opacity-70'
                        }`}
                      >
                        <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-[#FF7D85] uppercase">
                          {project.index} · {project.categoryLabel}
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                          {project.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ==================== ACT V (11.8s – 13.8s): GRAND FINALE LOCKUP ==================== */}
          {activeActId === 'finale' && (
            <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6">
              {/* Centered Nova Portrait Backdrop Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div
                  className="relative h-[430px] w-[390px] opacity-45 sm:h-[520px] sm:w-[470px]"
                  style={{
                    transform: `scale(${1 + actProgress * 0.12})`,
                  }}
                >
                  <img
                    src={posterPortrait.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="portrait-cinema-mask h-full w-full object-cover contrast-[1.06] brightness-[0.9]"
                    style={{ objectPosition: posterPortrait.objectPosition }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 62% 66% at 50% 45%, transparent 34%, rgba(5,6,9,0.65) 68%, #050609 92%)',
                    }}
                  />
                </div>
              </div>

              {/* Expanding Shockwave Halo */}
              <div
                aria-hidden="true"
                className="anim-cinema-shockwave pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 rounded-full border-2 border-[#E50914]"
              />

              {/* Colossal Finale Title Lockup */}
              <div
                className="anim-cinema-slam relative z-10 flex flex-col items-center"
                style={{
                  transform: `scale(${0.98 + actProgress * 0.08})`,
                }}
              >
                <p className="font-mono text-xs font-bold tracking-[0.4em] text-[#FF7D85] uppercase sm:text-sm">
                  CEO OF {COMPANY_NAME.toUpperCase()} · {EDUCATION_SHORT.toUpperCase()}
                </p>

                <h1
                  className="mt-2 font-cinema text-[clamp(4.4rem,13vw,9.4rem)] leading-[0.86] tracking-[0.06em] text-white"
                  style={{
                    textShadow:
                      '0 0 55px rgba(229,9,20,0.72), 0 0 120px rgba(229,9,20,0.4), 0 16px 40px rgba(0,0,0,0.95)',
                  }}
                >
                  {FOUNDER_NAME.toUpperCase()}
                </h1>

                <div className="mt-3 flex items-center gap-4">
                  <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#E50914] sm:w-20" />
                  <p className="text-sm font-extrabold tracking-[0.52em] text-[#E50914] uppercase sm:text-base">
                    THE SERIES
                  </p>
                  <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#E50914] sm:w-20" />
                </div>

                <p className="mt-4 text-xs font-semibold tracking-[0.26em] text-white/85 uppercase sm:text-sm">
                  {FOUNDER_TAGLINE}
                </p>
              </div>
            </div>
          )}

          {/* ==================== ACT VI (13.8s – 15.0s): CRIMSON ENERGY SPLIT FLASH ==================== */}
          {isRevealing && (
            <div className="pointer-events-none absolute inset-0 z-40" aria-hidden="true">
              {/* Blazing Center Horizontal Split Beam */}
              <div
                className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-white shadow-[0_0_40px_14px_rgba(229,9,20,0.95)]"
                style={{
                  opacity: Math.max(0, 1 - actProgress * 1.65),
                  transform: `translateY(-50%) scaleY(${1 + actProgress * 10})`,
                }}
              />
              {/* Bright Cinema Flash Dissolve */}
              <div
                className="absolute inset-0 bg-[#E50914]"
                style={{
                  opacity: Math.max(0, 0.36 * (1 - actProgress * 1.4)),
                }}
              />
            </div>
          )}

          {/* Bottom Cinema Progress Timeline & Live 00:00 / 00:15 Timecode */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-40 px-6 py-3 sm:px-10 sm:py-4"
            style={{ opacity: isRevealing ? Math.max(0, 1 - splitEase * 2.2) : 1 }}
          >
            <div className="mx-auto flex max-w-4xl items-center gap-4">
              <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-white/80">
                {formatCinemaTimecode(elapsedMs)}
              </span>

              <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#B81D24] via-[#E50914] to-[#FF6B73] shadow-[0_0_14px_rgba(229,9,20,0.95)]"
                  style={{ width: `${(totalProgress * 100).toFixed(2)}%` }}
                />
              </div>

              <span className="hidden font-mono text-[10px] font-semibold tracking-[0.22em] text-[#FF7D85] uppercase sm:inline">
                {FOUNDER_NAME.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
