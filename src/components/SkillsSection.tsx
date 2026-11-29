import { useRef, useState, type MouseEvent } from 'react';
import { Code2, Compass, Film, Palette } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroupItem } from '../data/portfolioData';
import { useSectionScrollReveal } from '../hooks/useScrollReveal';

function SkillIcon({ iconKey }: { iconKey: SkillGroupItem['iconKey'] }) {
  switch (iconKey) {
    case 'code':
      return <Code2 className="h-6 w-6" />;
    case 'palette':
      return <Palette className="h-6 w-6" />;
    case 'film':
      return <Film className="h-6 w-6" />;
    case 'compass':
      return <Compass className="h-6 w-6" />;
  }
}

function SkillCard3D({ group }: { group: SkillGroupItem }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 7).toFixed(2)),
      ry: Number((nx * 8).toFixed(2)),
    });
  };

  return (
    <div
      ref={ref}
      data-reveal
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0 });
      }}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms ease-out',
      }}
      className="skill-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#12141C] p-6 transition-colors hover:border-[#E50914]/50"
    >
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E50914]/15 text-[#E50914] transition-transform duration-300 group-hover:scale-110">
          <SkillIcon iconKey={group.iconKey} />
        </div>

        <p className="mt-5 text-xs font-semibold text-[#8C93A8]">{group.subtitle}</p>
        <h3 className="mt-1 font-display text-xl font-extrabold tracking-tight text-white">
          {group.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A8BD]">{group.description}</p>

        {/* Honest Core Skill List with Smooth Crimson Motion Bar (NO invented percentages) */}
        <ul className="mt-5 space-y-3 border-t border-white/10 pt-4">
          {group.skills.map((skill, idx) => (
            <li key={skill}>
              <div className="flex items-center justify-between text-sm font-semibold text-white">
                <span>{skill}</span>
                <span className="font-mono text-[11px] font-medium text-[#8C93A8]">
                  Core Focus
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#E50914] to-[#FF4D58] transition-transform duration-500 ease-out"
                  style={{
                    transform: hovered
                      ? 'scaleX(1)'
                      : `scaleX(${idx === 0 ? 0.92 : idx === 1 ? 0.84 : 0.78})`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionScrollReveal(sectionRef, { y: 34, duration: 0.68, stagger: 0.08 });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-t border-white/8 bg-[#08090D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
            Capabilities &amp; Craft
          </p>
          <h2 className="mt-3 font-cinema text-4xl tracking-[0.03em] text-white text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
            MY SKILLS. <span className="text-[#E50914]">CREATIVE TOOLKIT.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B4BACD]">
            Combining practical web development, Canva design, video production, and executive
            coordination across the UniGrova ecosystem.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <SkillCard3D key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
