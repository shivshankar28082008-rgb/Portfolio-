import { useMemo, useRef, useState } from 'react';
import { Film, Globe, Layers, Palette, Sparkles, X } from 'lucide-react';
import {
  CREATIVE_PORTFOLIO_ITEMS,
  PORTRAIT_GALLERY,
  type CreativeCategoryId,
  type CreativeShowcaseItem,
} from '../data/portfolioData';
import { useSectionScrollReveal } from '../hooks/useScrollReveal';
import { filterCreativeItems } from '../utils/portfolioLogic';

function CreativeArtboard({ item }: { item: CreativeShowcaseItem }) {
  const portrait =
    typeof item.portraitIndex === 'number' ? PORTRAIT_GALLERY[item.portraitIndex] : null;

  if (portrait) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1B1016] via-[#12141C] to-[#0B0D14] p-3">
        <div className="grid h-full grid-cols-12 items-center gap-3 rounded-lg border border-white/10 bg-[#0B0D14]/90 p-3">
          <div className="col-span-5 h-full overflow-hidden rounded-md">
            <img
              src={portrait.src}
              alt={`${item.title} editorial frame`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              style={{ objectPosition: portrait.objectPosition }}
            />
          </div>
          <div className="col-span-7 space-y-2">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#E50914]">
              UniGrova Creative
            </span>
            <p className="font-display text-sm font-bold leading-snug text-white">
              {item.categoryLabel}
            </p>
            <div className="flex items-center gap-1.5 pt-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E50914]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#4B5563]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (item.visualKind === 'video-reel') {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1B1016] via-[#12141C] to-[#0B0D14] p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1.5">
            <Film className="h-4 w-4 text-[#E50914]" />
            Timeline Edit Suite
          </span>
          <span className="font-mono text-[11px] text-[#9DA4B8]">00:00:24:12</span>
        </div>
        <div className="space-y-2 rounded-lg border border-white/10 bg-[#08090D] p-3">
          <div className="grid grid-cols-12 gap-1.5">
            <div className="col-span-4 h-3.5 rounded bg-[#E50914]" />
            <div className="col-span-5 h-3.5 rounded bg-white/25" />
            <div className="col-span-3 h-3.5 rounded bg-[#B81D24]" />
          </div>
          <div className="grid grid-cols-12 gap-1.5">
            <div className="col-span-2 h-2.5 rounded bg-white/15" />
            <div className="col-span-7 h-2.5 rounded bg-[#E50914]/65" />
            <div className="col-span-3 h-2.5 rounded bg-white/15" />
          </div>
          <div className="grid grid-cols-12 gap-1.5">
            <div className="col-span-6 h-2 rounded bg-white/12" />
            <div className="col-span-6 h-2 rounded bg-[#E50914]/35" />
          </div>
        </div>
      </div>
    );
  }

  if (item.visualKind === 'web-ui') {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#161926] via-[#12141C] to-[#0B0D14] p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-4 w-4 text-[#E50914]" />
            Responsive Web Layout
          </span>
          <span className="font-mono text-[11px] text-[#9DA4B8]">HTML · CSS · JS</span>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-lg border border-white/10 bg-[#08090D] p-3">
          <div className="col-span-2 space-y-1.5">
            <div className="h-2.5 w-20 rounded bg-[#E50914]" />
            <div className="h-2 w-full rounded bg-white/20" />
            <div className="h-2 w-4/5 rounded bg-white/12" />
          </div>
          <div className="rounded bg-gradient-to-br from-[#E50914] via-[#991B1B] to-[#181B26]" />
        </div>
      </div>
    );
  }

  if (item.visualKind === 'canva-kit') {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1C1219] via-[#12141C] to-[#0B0D14] p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1.5">
            <Palette className="h-4 w-4 text-[#E50914]" />
            Canva Design Board
          </span>
          <span className="font-mono text-[11px] text-[#9DA4B8]">Brand Kit</span>
        </div>
        <div className="grid grid-cols-4 gap-2 rounded-lg border border-white/10 bg-[#08090D] p-3">
          <div className="h-12 rounded bg-[#E50914]" />
          <div className="h-12 rounded bg-[#F43F5E]" />
          <div className="h-12 rounded bg-[#334155]" />
          <div className="h-12 rounded bg-white/90" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#19121B] via-[#12141C] to-[#0B0D14] p-4">
      <div className="flex items-center justify-between text-xs font-semibold text-white">
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-4 w-4 text-[#E50914]" />
          Interactive 3D Lab
        </span>
        <Sparkles className="h-4 w-4 text-[#E50914]" />
      </div>
      <div className="flex items-center justify-center rounded-lg border border-white/10 bg-[#08090D] py-4">
        <div className="anim-disk-spin h-12 w-12 rounded-xl border-2 border-[#E50914]/70 bg-gradient-to-br from-[#E50914]/40 via-[#181B26] to-[#08090D]" />
      </div>
    </div>
  );
}

export function CreativePortfolioSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<CreativeCategoryId>('all');
  const [selectedItem, setSelectedItem] = useState<CreativeShowcaseItem | null>(null);

  useSectionScrollReveal(sectionRef, { y: 34, duration: 0.68, stagger: 0.08 });

  const visibleItems = useMemo(
    () => filterCreativeItems(CREATIVE_PORTFOLIO_ITEMS, filter),
    [filter]
  );

  return (
    <section
      id="creative"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-t border-white/8 bg-[#0B0D14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
              Creative Portfolio · Design &amp; Digital Media
            </p>
            <h2 className="mt-3 font-cinema text-4xl tracking-[0.03em] text-white text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
              CREATIVITY MEETS <span className="text-[#E50914]">TECHNOLOGY.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B4BACD]">
              Visual craft spanning website designs, Canva graphics, promotional posters, video
              editing work, social media creatives, digital branding, and technology experiments.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter creative portfolio"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#12141C] p-1.5"
          >
            {(
              [
                { id: 'all', label: 'All Work' },
                { id: 'web', label: 'Web & Tech' },
                { id: 'canva', label: 'Canva & Posters' },
                { id: 'video', label: 'Video Editing' },
                { id: 'branding', label: 'Branding & Social' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 sm:text-sm ${
                    active
                      ? 'bg-[#E50914] text-white shadow-sm'
                      : 'text-[#A1A8BD] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              data-reveal
              onClick={() => setSelectedItem(item)}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#12141C] p-4 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E50914]/55 hover:bg-[#171A25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <CreativeArtboard item={item} />
              <div className="px-1 pb-1 pt-4">
                <p className="text-xs font-bold text-[#E50914]">{item.categoryLabel}</p>
                <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9DA4B8]">{item.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Dark Cinema Lightbox Modal for Selected Creative Work */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="creative-modal-title"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#12141C] p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#E50914]">
                  {selectedItem.categoryLabel}
                </p>
                <h3
                  id="creative-modal-title"
                  className="mt-1 font-display text-xl font-extrabold text-white"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close creative showcase preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white hover:border-[#E50914] hover:bg-[#E50914]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <CreativeArtboard item={selectedItem} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#B4BACD]">{selectedItem.summary}</p>
          </div>
        </div>
      )}
    </section>
  );
}
