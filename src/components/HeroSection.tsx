import { useRef, useState, type MouseEvent } from 'react';
import { ArrowDown, ArrowUpRight, Info, Play } from 'lucide-react';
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
import { HeroThreeCanvas } from '../three/HeroThreeCanvas';
import { HeroEntryTransition } from './HeroEntryTransition';

interface HeroSectionProps {
  activePortraitIndex: number;
  onSelectPortrait: (index: number) => void;
  onReplayIntro: () => void;
  entryPulse?: number;
}

const CONTINUE_EXPLORING_EPISODES = [
  {
    ep: 'EP 01',
    title: 'About Tannu',
    subtitle: 'CEO Vision & Identity',
    href: '#about',
    progress: '82%',
  },
  {
    ep: 'EP 02',
    title: 'Inside UniGrova',
    subtitle: 'Story, Mission & Pillars',
    href: '#unigrova',
    progress: '68%',
  },
  {
    ep: 'EP 03',
    title: 'Verified Originals',
    subtitle: 'OS, C, Linux & Backend',
    href: '#projects',
    progress: '54%',
  },
  {
    ep: 'EP 04',
    title: 'Creative Toolkit',
    subtitle: 'HTML · CSS · JS · Canva · Video',
    href: '#skills',
    progress: '40%',
  },
  {
    ep: 'EP 05',
    title: 'Visual Episodes',
    subtitle: 'Design & Media Portfolio',
    href: '#creative',
    progress: '28%',
  },
];

export function HeroSection({
  activePortraitIndex,
  onSelectPortrait,
  onReplayIntro,
  entryPulse = 0,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [imgErrorIds, setImgErrorIds] = useState<Record<string, boolean>>({});

  const activePortrait = PORTRAIT_GALLERY[activePortraitIndex] ?? PORTRAIT_GALLERY[0];

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = portraitWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 8).toFixed(2)),
      ry: Number((nx * 10).toFixed(2)),
      px: Number((nx * 12).toFixed(2)),
      py: Number((ny * 10).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, px: 0, py: 0 });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#08090D] pb-14 pt-8 sm:pb-16 sm:pt-12 lg:min-h-[calc(100vh-4rem)] lg:pt-10"
    >
      {/* Dramatic Deep Obsidian + Crimson Cinema Radial Atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute right-[4%] top-[6%] h-[540px] w-[540px] rounded-full blur-3xl lg:h-[680px] lg:w-[680px]"
          style={{
            background:
              'radial-gradient(circle, rgba(229,9,20,0.38) 0%, rgba(155,15,24,0.18) 42%, rgba(8,9,13,0) 74%)',
          }}
        />
        <div
          className="absolute -left-24 top-12 h-[380px] w-[380px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(184,29,36,0.14) 0%, rgba(8,9,13,0) 70%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#08090D] via-[#08090D]/75 to-transparent" />
      </div>

      {/* Live Interactive Three.js 3D Obsidian & Crimson Scene */}
      <HeroThreeCanvas />

      <HeroEntryTransition triggerKey={entryPulse} isPostIntro={entryPulse > 0}>
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Cinematic Series Title Lockup (Matches Reference Screen 1) */}
            <div className="lg:col-span-6">
              <div className="hero-stagger flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="font-cinema text-2xl leading-none text-[#E50914]"
                >
                  T
                </span>
                <span className="text-[11px] font-bold tracking-[0.32em] text-white/75 uppercase">
                  SERIES
                </span>
              </div>

              <h1 className="hero-slam-title mt-2 font-cinema text-[clamp(3.6rem,7.8vw,6.4rem)] leading-[0.88] tracking-[0.03em] text-white drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
                {FOUNDER_NAME.toUpperCase()}
              </h1>

              <p className="hero-stagger mt-2 text-xs font-bold tracking-[0.38em] text-[#E50914] uppercase sm:text-sm">
                The Series
              </p>

              {/* Reference-Style Metadata Line (Strictly Verified Facts) */}
              <div className="hero-stagger mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-medium text-[#C8CDD9] sm:text-[13px]">
                <span className="rounded border border-white/25 bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-white">
                  CEO
                </span>
                <span className="font-semibold text-white">{COMPANY_NAME}</span>
                <span aria-hidden="true" className="text-white/35">
                  •
                </span>
                <span className="font-semibold text-white">{EDUCATION_SHORT}</span>
                <span aria-hidden="true" className="text-white/35">
                  •
                </span>
                <span>{VERIFIED_PROJECTS.length} Originals</span>
                <span aria-hidden="true" className="text-white/35">
                  •
                </span>
                <span>HTML5 · CSS3 · JavaScript</span>
              </div>

              {/* Wide-Tracked Uppercase Capabilities Line */}
              <p className="hero-stagger mt-3 text-[11px] font-bold tracking-[0.22em] text-white/85 uppercase sm:text-xs">
                DIPLOMA IN CSE (LPU) • CEO OF {COMPANY_NAME.toUpperCase()} • WEB · CANVA · VIDEO
              </p>

              {/* Executive Description */}
              <p className="hero-stagger mt-4 max-w-xl text-sm leading-relaxed text-[#B8BFD1] sm:text-base">
                {EDUCATION_PROGRAM} student at{' '}
                <span className="font-semibold text-white">{EDUCATION_INSTITUTION}</span> and CEO of{' '}
                <span className="font-semibold text-white">{COMPANY_NAME}</span> — passionate about
                web development, Canva design, video editing, and meaningful digital innovation.{' '}
                <span className="font-semibold text-white">{FOUNDER_TAGLINE}</span>
              </p>

            {/* Reference-Faithful Action Row: White Play Intro + Dark Secondary + Circular Info */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-[#08090D] shadow-[0_10px_30px_rgba(255,255,255,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D]"
              >
                <Play className="h-4 w-4 fill-current" />
                Play Intro
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-[#1B1E2A]/85 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#252938] whitespace-nowrap shrink-0"
              >
                <ArrowDown className="h-4 w-4 text-[#E50914]" />
                View Projects
              </a>

              <a
                href="#about"
                aria-label="More info about Tannu Kumari"
                title="About Tannu Kumari"
                className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/25 bg-white/[0.04] text-white/90 transition-all duration-200 hover:border-white/60 hover:bg-white/10 hover:text-white shrink-0"
              >
                <Info className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Dramatic Feathered Cinema Portrait + Floating Dark Glass Callouts */}
          <div className="hero-portrait-reveal lg:col-span-6">
            <div
              ref={portraitWrapRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={resetTilt}
              data-testid="hero-portrait-stage"
              data-portrait-id={activePortrait.id}
              className="relative mx-auto flex max-w-[520px] flex-col items-center"
              style={{ perspective: '1100px' }}
            >
              {/* Soft Crimson Halo Directly Behind Portrait */}
              <div
                aria-hidden="true"
                className="anim-aura-spin pointer-events-none absolute inset-4 rounded-full opacity-75"
                style={{
                  background:
                    'radial-gradient(circle, rgba(229,9,20,0.48) 0%, rgba(184,29,36,0.22) 45%, rgba(8,9,13,0) 72%)',
                  filter: 'blur(36px)',
                }}
              />

              {/* Subtle Flanking Callout 1 (Left — Matches Reference Glass Card Placement) */}
              <div
                className="hero-callout-reveal glass-card-blur pointer-events-none absolute -left-2 top-[34%] z-20 hidden rounded-lg px-3.5 py-2.5 sm:block lg:-left-4"
                style={{
                  transform: `translate3d(${tilt.px * 0.65}px, ${tilt.py * 0.5}px, 0)`,
                  transition: 'transform 180ms ease-out',
                }}
              >
                <p className="text-xs font-bold tracking-wide text-white">
                  CEO · {COMPANY_NAME}
                </p>
                <p className="mt-0.5 text-[10px] font-medium tracking-[0.12em] text-[#A8AFC2] uppercase">
                  Leading Ideas
                </p>
              </div>

              {/* Subtle Flanking Callout 2 (Right — Matches Reference University Glass Card) */}
              <div
                className="hero-callout-reveal glass-card-blur pointer-events-none absolute -right-2 top-[22%] z-20 hidden rounded-lg px-3.5 py-2.5 sm:block lg:-right-2"
                style={{
                  transform: `translate3d(${-tilt.px * 0.65}px, ${tilt.py * 0.5}px, 0)`,
                  transition: 'transform 180ms ease-out',
                }}
              >
                <p className="text-xs font-bold tracking-wide text-white">Diploma in CSE</p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#FF6B73] uppercase">
                  LPU · Student
                </p>
              </div>

              {/* Seamless Feathered Animated Portrait (Blends Organically Into Cinema Backdrop) */}
              <div className="anim-portrait-float relative w-full max-w-[440px]">
                <div
                  className="relative aspect-[4/4.35] w-full overflow-hidden transition-transform duration-200 ease-out"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.px * 0.35}px, ${tilt.py * 0.35}px, 0)`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {!imgErrorIds[activePortrait.id] ? (
                    <img
                      key={activePortrait.id}
                      src={activePortrait.src}
                      alt={`${FOUNDER_NAME} — ${activePortrait.label}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrorIds((prev) => ({ ...prev, [activePortrait.id]: true }))
                      }
                      className="portrait-cinema-mask h-full w-full object-cover contrast-[1.03] brightness-[0.96] transition-transform duration-500 ease-out"
                      style={{
                        objectPosition: activePortrait.objectPosition,
                        transform: `scale(1.03) translate3d(${-tilt.px * 0.35}px, ${-tilt.py * 0.35}px, 0)`,
                      }}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#12141C] p-6 text-center">
                      <span className="font-cinema text-5xl text-[#E50914]">TK</span>
                      <span className="mt-2 text-sm font-semibold text-white">
                        {FOUNDER_NAME}
                      </span>
                    </div>
                  )}

                  {/* Radial Edge Vignette + Bottom Obsidian Blend Fade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 64% 68% at 50% 44%, transparent 40%, rgba(8,9,13,0.52) 70%, #08090D 92%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08090D] via-[#08090D]/75 to-transparent"
                  />
                </div>
              </div>

              {/* Compact Interactive Switcher for All 4 Uploaded Portraits */}
              <div
                role="group"
                aria-label="Switch animated portrait photo"
                className="relative z-20 -mt-5 flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#12141C]/90 p-1.5 shadow-xl backdrop-blur-md"
              >
                {PORTRAIT_GALLERY.map((photo, idx) => {
                  const selected = idx === activePortraitIndex;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => onSelectPortrait(idx)}
                      aria-pressed={selected}
                      aria-label={`Show ${photo.label}`}
                      className={`group relative h-12 w-12 overflow-hidden rounded-lg border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                        selected
                          ? 'scale-105 border-[#E50914] shadow-[0_0_16px_rgba(229,9,20,0.45)]'
                          : 'border-white/10 opacity-70 hover:scale-105 hover:border-white/40 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                        style={{ objectPosition: photo.objectPosition }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Peeking Netflix Row: "Continue Exploring" (Matches Reference Screen 1 Bottom!) */}
        <div className="hero-stagger mt-12 border-t border-white/8 pt-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
              Continue Exploring
            </h2>
            <a
              href="#about"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#A1A8BD] transition-colors hover:text-white"
            >
              Start from Episode 01
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
            </a>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CONTINUE_EXPLORING_EPISODES.map((ep) => (
              <a
                key={ep.ep}
                href={ep.href}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#12141C]/90 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#E50914]/55 hover:bg-[#181B26]"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A8BD]">
                  <span className="font-semibold text-[#E50914]">{ep.ep}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
                <p className="mt-2 font-display text-sm font-bold text-white">{ep.title}</p>
                <p className="mt-0.5 truncate text-xs text-[#949CB2]">{ep.subtitle}</p>
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#E50914] transition-all duration-300 group-hover:w-full"
                    style={{ width: ep.progress }}
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
        </div>
      </HeroEntryTransition>
    </section>
  );
}
