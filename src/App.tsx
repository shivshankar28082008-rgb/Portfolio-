/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutSection } from './components/AboutSection';
import { AtmosphereChrome } from './components/AtmosphereChrome';
import { CreativePortfolioSection } from './components/CreativePortfolioSection';
import { HeroSection } from './components/HeroSection';
import { IntroCurtain } from './components/IntroCurtain';
import {
  ContactSection,
  JourneySection,
  VisionSection,
} from './components/JourneyVisionContact';
import { Navbar } from './components/Navbar';
import { ProjectsShowcaseSection } from './components/ProjectsShowcaseSection';
import { SkillsSection } from './components/SkillsSection';
import { UniGrovaEcosystemSection } from './components/UniGrovaEcosystemSection';
import {
  COMPANY_NAME,
  FOUNDER_NAME,
  FOUNDER_TAGLINE,
  GITHUB_PROFILE_URL,
  UNIGROVA_WEBSITE_URL,
} from './data/portfolioData';
import { useSectionScrollReveal } from './hooks/useScrollReveal';
import { fetchPublicGitHubActivity, type GitHubActivityPayload } from './utils/githubApi';

gsap.registerPlugin(ScrollTrigger);

function shouldShowIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return true;
}

export default function App() {
  // Index 0 = Latest uploaded blazer portrait of Tannu Kumari
  const [activePortraitIndex, setActivePortraitIndex] = useState(0);
  const [introOpen, setIntroOpen] = useState<boolean>(shouldShowIntroOnLoad);
  const [introAutoPlay, setIntroAutoPlay] = useState<boolean>(false);
  const [heroEntryPulse, setHeroEntryPulse] = useState<number>(0);
  const footerRef = useRef<HTMLElement | null>(null);

  useSectionScrollReveal(footerRef, { y: 20, duration: 0.62, stagger: 0.08, start: 'top 95%' });

  const [github, setGithub] = useState<GitHubActivityPayload>({
    profile: null,
    repos: [],
    backendCommits: [],
    status: 'loading',
  });

  const loadGitHub = useCallback((signal?: AbortSignal) => {
    setGithub((prev) => ({ ...prev, status: 'loading' }));
    fetchPublicGitHubActivity(signal).then((result) => {
      if (signal?.aborted) return;
      setGithub({
        profile: result.profile,
        repos: result.repos,
        backendCommits: result.backendCommits,
        status: result.ok ? 'ready' : 'unavailable',
      });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadGitHub(controller.signal);
    return () => controller.abort();
  }, [loadGitHub]);

  const handleRevealStart = useCallback(() => {
    setHeroEntryPulse((n) => n + 1);
  }, []);

  const handleEnterFromIntro = useCallback(() => {
    setIntroOpen(false);
    setIntroAutoPlay(false);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroAutoPlay(true);
    setIntroOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#08090D] text-[#F5F6FA]">
      <IntroCurtain
        open={introOpen}
        autoPlayOnOpen={introAutoPlay}
        activePortraitIndex={activePortraitIndex}
        onRevealStart={handleRevealStart}
        onEnter={handleEnterFromIntro}
      />

      <AtmosphereChrome />
      <Navbar activePortraitIndex={activePortraitIndex} />

      <main>
        <HeroSection
          activePortraitIndex={activePortraitIndex}
          onSelectPortrait={setActivePortraitIndex}
          onReplayIntro={handleReplayIntro}
          entryPulse={heroEntryPulse}
        />

        <AboutSection
          activePortraitIndex={activePortraitIndex}
          onSelectPortrait={setActivePortraitIndex}
        />

        <UniGrovaEcosystemSection />

        <ProjectsShowcaseSection
          github={github}
          onRefreshGitHub={() => loadGitHub()}
        />

        <SkillsSection />

        <CreativePortfolioSection />

        <JourneySection />

        <VisionSection />

        <ContactSection />
      </main>

      <footer
        ref={footerRef}
        className="border-t border-white/10 bg-[#06070A] py-10"
      >
        <div
          data-reveal
          className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left"
        >
          <div>
            <p className="font-display text-sm font-bold text-white">
              © {new Date().getFullYear()} {FOUNDER_NAME} · CEO of {COMPANY_NAME}
            </p>
            <p className="mt-0.5 text-xs text-[#8C93A8]">{FOUNDER_TAGLINE}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-[#9DA4B8]">
            <a href="#home" className="hover:text-white">
              Home
            </a>
            <a href="#unigrova" className="hover:text-white">
              UniGrova
            </a>
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
            <a
              href={UNIGROVA_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E50914]"
            >
              unigrova.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
