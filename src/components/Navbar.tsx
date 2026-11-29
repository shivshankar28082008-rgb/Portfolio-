import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FOUNDER_NAME, NAV_ITEMS, PORTRAIT_GALLERY } from '../data/portfolioData';

interface NavbarProps {
  activePortraitIndex?: number;
}

export function Navbar({ activePortraitIndex = 0 }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activePortrait = PORTRAIT_GALLERY[activePortraitIndex] ?? PORTRAIT_GALLERY[0];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#08090D]/92 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.55)]'
          : 'border-b border-transparent bg-gradient-to-b from-[#08090D]/95 via-[#08090D]/70 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Netflix-Style T SERIES Wordmark */}
        <a
          href="#home"
          aria-label={`${FOUNDER_NAME} Series Home`}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
        >
          <span
            aria-hidden="true"
            className="font-cinema text-[28px] leading-none tracking-tight text-[#E50914]"
          >
            T
          </span>
          <span className="text-[11px] font-bold tracking-[0.28em] text-white/95 uppercase">
            SERIES
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links with crimson active underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-white' : 'text-[#9DA4B8] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#E50914] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: LET'S BUILD CTA + Mini Profile Tile + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="inline-flex min-h-[36px] items-center justify-center rounded-md border border-white/20 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] text-white uppercase transition-all hover:border-[#E50914] hover:bg-[#E50914] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            Let&apos;s Build
          </a>

          <a
            href="#about"
            aria-label={`View ${FOUNDER_NAME} profile`}
            className="hidden h-8 w-8 shrink-0 overflow-hidden rounded-md border border-white/20 transition-all hover:border-[#E50914] sm:block"
          >
            <img
              src={activePortrait.src}
              alt={FOUNDER_NAME}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              style={{ objectPosition: activePortrait.objectPosition }}
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#E50914]/60 hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0D0F16]/98 px-5 pb-5 pt-3 shadow-2xl backdrop-blur-md lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E50914]/20 text-white border border-[#E50914]/50'
                      : 'text-[#B4BACD] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
