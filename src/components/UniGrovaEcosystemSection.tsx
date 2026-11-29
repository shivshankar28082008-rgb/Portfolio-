import { useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  COMPANY_NAME,
  ECOSYSTEM_TAGLINE,
  FOUNDER_NAME,
  UNIGROVA_PILLARS,
  UNIGROVA_STORY_CHAPTERS,
  UNIGROVA_WEBSITE_URL,
  type UniGrovaStoryChapter,
} from '../data/portfolioData';
import { useSectionScrollReveal } from '../hooks/useScrollReveal';
import { getUniGrovaStoryChapter } from '../utils/portfolioLogic';

function ChapterIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: UniGrovaStoryChapter['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'vision':
      return <Compass className={className} />;
    case 'learning':
      return <GraduationCap className={className} />;
    case 'craft':
      return <Layers className={className} />;
    case 'leadership':
      return <Sparkles className={className} />;
  }
}

export function UniGrovaEcosystemSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const emblemRef = useRef<HTMLDivElement | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>(UNIGROVA_STORY_CHAPTERS[0].id);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useSectionScrollReveal(sectionRef, { y: 34, duration: 0.68, stagger: 0.08 });

  const activeChapter = useMemo(
    () => getUniGrovaStoryChapter(UNIGROVA_STORY_CHAPTERS, activeChapterId),
    [activeChapterId]
  );

  const handleTiltMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = emblemRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 8).toFixed(2)),
      ry: Number((nx * 10).toFixed(2)),
    });
  };

  return (
    <section
      id="unigrova"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-t border-white/8 bg-[#08090D] py-20 sm:py-24"
    >
      {/* Subtle Crimson Cinema Spotlight Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="anim-orb-a absolute left-1/4 top-10 h-72 w-72 rounded-full bg-[#E50914]/12 blur-3xl" />
        <div className="anim-orb-b absolute bottom-20 right-12 h-80 w-80 rounded-full bg-[#B81D24]/12 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Top Executive Intro About UniGrova */}
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
              About {COMPANY_NAME} · Technology &amp; Learning Ecosystem
            </p>
            <h2 className="mt-3 font-cinema text-4xl tracking-[0.03em] text-white text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
              {ECOSYSTEM_TAGLINE.toUpperCase()}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B4BACD] sm:text-lg">
              <strong className="font-semibold text-white">{COMPANY_NAME}</strong> is a
              forward-looking technology initiative dedicated to making practical digital tools,
              interactive coding education, and browser-based learning accessible to students and
              modern creators — led with a balance of engineering clarity, creative design, and
              purposeful collaboration.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={UNIGROVA_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#E50914] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(229,9,20,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#f6121d] whitespace-nowrap shrink-0"
            >
              Visit UniGrova Official
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Interactive Story Stage: Left 3D Brand Emblem + Right Deep Narrative Chapters */}
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left 5 cols: Sculptural 3D UniGrova Manifesto Card */}
          <div data-reveal className="lg:col-span-5" style={{ perspective: '1000px' }}>
            <div
              ref={emblemRef}
              onMouseMove={handleTiltMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 180ms ease-out',
              }}
              className="glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7 sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#E50914]/18 blur-2xl"
              />

              <div>
                {/* Floating 3D-Styled UniGrova Emblem */}
                <div className="relative flex items-center gap-4">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E50914] to-[#8A0B13] font-cinema text-2xl tracking-wider text-white shadow-lg shadow-[#E50914]/30">
                    UG
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold tracking-tight text-white">
                      {COMPANY_NAME}
                    </p>
                    <p className="text-xs font-semibold text-[#E50914]">
                      Led by {FOUNDER_NAME} · CEO
                    </p>
                  </div>
                </div>

                <blockquote className="mt-7 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                  &ldquo;Great technology should feel welcoming — turning everyday curiosity into
                  real digital skills and helpful web experiences.&rdquo;
                </blockquote>

                <p className="mt-4 text-sm leading-relaxed text-[#A1A8BD]">
                  Rather than treating education, utilities, and creative design as separate
                  worlds, UniGrova weaves them into one approachable digital philosophy where
                  learners can experiment directly from the browser without friction.
                </p>
              </div>

              {/* Quiet Flagship Links Mentioned Naturally Inside Story */}
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8C93A8]">
                  Live Learning Spaces Under {COMPANY_NAME}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm font-semibold">
                  <a
                    href="https://codevaible.unigrova.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white hover:text-[#E50914]"
                  >
                    Codevaible
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
                  </a>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <a
                    href="https://linuxunigrova.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white hover:text-[#E50914]"
                  >
                    Linux UniGrova
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
                  </a>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <a
                    href={UNIGROVA_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#A1A8BD] hover:text-white"
                  >
                    unigrova.com
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Interactive Deep-Dive Story Reader */}
          <div data-reveal className="lg:col-span-7">
            <div
              data-testid="unigrova-story-panel"
              className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                {/* Interactive Chapter Switcher — Single-Row 4-Column Desktop Strip */}
                <div
                  role="tablist"
                  aria-label="Explore UniGrova story chapters"
                  className="grid grid-cols-2 gap-2 border-b border-white/10 pb-5 sm:grid-cols-4"
                >
                  {UNIGROVA_STORY_CHAPTERS.map((chapter) => {
                    const active = chapter.id === activeChapter.id;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveChapterId(chapter.id)}
                        className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                          active
                            ? 'bg-[#E50914] text-white shadow-sm shadow-[#E50914]/35'
                            : 'border border-white/8 bg-white/[0.04] text-[#A1A8BD] hover:border-white/20 hover:bg-white/[0.08] hover:text-white'
                        }`}
                      >
                        <span className="font-mono text-[11px] opacity-80">{chapter.index}.</span>
                        <span className="truncate">{chapter.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Chapter Narrative Content */}
                <div className="mt-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E50914]/15 text-[#E50914]">
                      <ChapterIcon iconKey={activeChapter.iconKey} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#E50914]">
                        Chapter {activeChapter.index} · {activeChapter.label}
                      </p>
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-white">
                        {activeChapter.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 font-display text-lg font-bold leading-snug text-white">
                    {activeChapter.headline}
                  </p>

                  <p className="mt-3 text-base leading-relaxed text-[#B4BACD]">
                    {activeChapter.body}
                  </p>

                  <p className="mt-4 rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3.5 text-sm leading-relaxed text-[#D4D8E6]">
                    {activeChapter.detail}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-[#8C93A8]">
                <span>Select any chapter above to read more about UniGrova</span>
                <span className="font-mono text-[#E50914]">
                  {activeChapter.index} / 0{UNIGROVA_STORY_CHAPTERS.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Philosophy Pillars That Define UniGrova */}
        <div
          data-testid="unigrova-pillars-grid"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {UNIGROVA_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              data-reveal
              className="rounded-xl border border-white/10 bg-[#12141C] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#E50914]/50 hover:bg-[#171A24]"
            >
              <span className="inline-block font-mono text-xs font-bold text-[#E50914]">
                {pillar.index}.
              </span>
              <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9DA4B8]">{pillar.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
