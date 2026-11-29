import { useRef } from 'react';
import { Compass, GraduationCap, Lightbulb, Sparkles } from 'lucide-react';
import {
  COMPANY_NAME,
  EDUCATION_INSTITUTION,
  EDUCATION_PROGRAM,
  FOUNDER_NAME,
  PORTRAIT_GALLERY,
} from '../data/portfolioData';
import { useSectionScrollReveal } from '../hooks/useScrollReveal';

interface AboutSectionProps {
  activePortraitIndex: number;
  onSelectPortrait: (index: number) => void;
}

const IDENTITY_PILLARS = [
  {
    icon: GraduationCap,
    title: 'Diploma CSE · LPU',
    text: 'Computer Science & Engineering diploma student at Lovely Professional University (LPU).',
  },
  {
    icon: Compass,
    title: 'CEO · UniGrova',
    text: 'Guiding UniGrova’s organizational direction, strategic planning, and ecosystem growth.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Tech Craft',
    text: 'Uniting HTML, CSS, JavaScript, Canva brand design, and video editing into modern digital craft.',
  },
];

export function AboutSection({ activePortraitIndex, onSelectPortrait }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionScrollReveal(sectionRef, { selector: '.about-reveal', y: 34, duration: 0.68, stagger: 0.08 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-t border-white/8 bg-[#0B0D14] py-20 sm:py-24"
    >
      {/* Subtle Crimson Atmospheric Accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="anim-orb-a absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#E50914]/12 blur-3xl" />
        <div className="anim-orb-b absolute -left-20 bottom-12 h-64 w-64 rounded-full bg-[#B81D24]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Animated Interactive Portrait Gallery Grid (All 4 Uploaded Photos Animated) */}
          <div className="about-reveal lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {PORTRAIT_GALLERY.map((photo, idx) => {
                const isActive = idx === activePortraitIndex;
                const staggerFloat = idx % 2 === 1 ? 'translate-y-4 sm:translate-y-6' : '';
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onSelectPortrait(idx)}
                    aria-pressed={isActive}
                    aria-label={`Select ${photo.label} portrait`}
                    className={`group relative overflow-hidden rounded-2xl border bg-[#12141C] p-1.5 text-left transition-all duration-300 hover:-translate-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${staggerFloat} ${
                      isActive
                        ? 'border-[#E50914] shadow-[0_18px_42px_-16px_rgba(229,9,20,0.45)]'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-[#08090D]">
                      <img
                        src={photo.src}
                        alt={`${FOUNDER_NAME} — ${photo.label}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        style={{ objectPosition: photo.objectPosition }}
                      />
                      <div
                        aria-hidden="true"
                        className="anim-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/40 to-transparent px-3 pb-2.5 pt-8">
                        <span className="block text-xs font-semibold text-white">
                          {photo.label}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial CEO Narrative & Leadership Identity */}
          <div className="lg:col-span-7">
            <p className="about-reveal text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
              About Me · {FOUNDER_NAME}
            </p>

            <h2 className="about-reveal mt-3 font-cinema text-4xl tracking-[0.03em] text-white text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
              MORE THAN A TITLE. <span className="text-[#E50914]">A VISION.</span>
            </h2>

            <div className="about-reveal mt-6 space-y-4 text-base leading-relaxed text-[#B4BACD] sm:text-lg">
              <p>
                I am a <strong className="font-semibold text-white">{EDUCATION_PROGRAM}</strong>{' '}
                student at{' '}
                <strong className="font-semibold text-white">{EDUCATION_INSTITUTION}</strong> and
                Chief Executive Officer (CEO) of{' '}
                <strong className="font-semibold text-white">{COMPANY_NAME}</strong>, contributing
                to organizational direction, strategic planning, and the growth of a student-friendly
                technology ecosystem.
              </p>
              <p>
                I believe in transforming creative ideas into meaningful digital experiences
                through technology, collaboration and innovation.
              </p>
            </div>

            {/* Leadership & Creative Pillars */}
            <div className="about-reveal mt-8 grid gap-4 sm:grid-cols-3">
              {IDENTITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-white/10 bg-[#12141C] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#E50914]/45"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E50914]/15 text-[#E50914]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9DA4B8]">{pillar.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="about-reveal mt-7 flex items-center gap-3 text-sm font-medium text-[#9DA4B8]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#E50914]" />
              <span>
                Click any portrait frame on the left to sync and animate it in the Hero stage above.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
