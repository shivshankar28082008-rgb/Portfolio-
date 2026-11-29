import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  Code2,
  Compass,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  RefreshCw,
  Terminal,
  X,
} from 'lucide-react';
import {
  GITHUB_BACKEND_COMMITS_URL,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  PROJECT_CATEGORIES,
  VERIFIED_PROJECTS,
  type ProjectCategoryId,
  type VerifiedProject,
} from '../data/portfolioData';
import { useSectionScrollReveal } from '../hooks/useScrollReveal';
import { formatIsoDateShort, type GitHubActivityPayload } from '../utils/githubApi';
import {
  computeDiskSeekSequence,
  filterVerifiedProjects,
  type GitHubCommitSummary,
  type GitHubRepoSummary,
} from '../utils/portfolioLogic';

const SAMPLE_DISK_QUEUE = [98, 183, 37, 122, 14, 124];
const SAMPLE_DISK_HEAD = 53;

// Bespoke interactive previews inside each project card — ZERO images ("project me iamge mat lagoo")
function DiskSchedulingPreview() {
  const [algo, setAlgo] = useState<'FCFS' | 'SSTF' | 'SCAN'>('FCFS');
  const { order, totalSeek } = useMemo(
    () => computeDiskSeekSequence(SAMPLE_DISK_QUEUE, SAMPLE_DISK_HEAD, algo),
    [algo]
  );

  const svgPoints = order
    .map((track, idx) => {
      const x = 16 + (track / 200) * 268;
      const y = 14 + (idx / Math.max(order.length - 1, 1)) * 78;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="rounded-xl border border-white/10 bg-[#08090D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-[#E50914]">
          Interactive Seek Visualizer
        </span>
        <div className="flex items-center gap-1">
          {(['FCFS', 'SSTF', 'SCAN'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setAlgo(mode)}
              className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                algo === mode
                  ? 'bg-[#E50914] text-white'
                  : 'bg-white/[0.06] text-[#A1A8BD] hover:text-white'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 300 104"
        className="mt-3 h-24 w-full"
        role="img"
        aria-label={`${algo} disk head movement diagram`}
      >
        <line x1="16" y1="8" x2="284" y2="8" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <polyline
          fill="none"
          stroke="#E50914"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={svgPoints}
        />
        {order.map((track, idx) => {
          const x = 16 + (track / 200) * 268;
          const y = 14 + (idx / Math.max(order.length - 1, 1)) * 78;
          return (
            <circle
              key={`${algo}-${idx}-${track}`}
              cx={x}
              cy={y}
              r={idx === 0 ? 4.5 : 3.5}
              fill={idx === 0 ? '#FFFFFF' : '#E50914'}
              stroke="#08090D"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-[#9DA4B8] tabular-nums">
        <span>Head: {SAMPLE_DISK_HEAD}</span>
        <span>Total Seek: {totalSeek} cyl</span>
      </div>
    </div>
  );
}

function BillingCPreview() {
  return (
    <div className="rounded-xl border border-white/10 bg-[#08090D] p-4 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-semibold text-[#E50914]">billing_system.c</span>
        <span className="text-[11px] text-[#9DA4B8]">C Console Output</span>
      </div>
      <div className="mt-3 space-y-1.5 text-[11px] text-white tabular-nums">
        <div className="flex justify-between">
          <span className="text-[#8C93A8]">Customer</span>
          <span className="font-semibold">Walk-in Invoice</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#8C93A8]">Items × Qty</span>
          <span>Auto-Calculated</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#8C93A8]">Discount &amp; GST</span>
          <span className="text-[#F87171]">Applied Dynamically</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-dashed border-white/15 pt-2 font-semibold text-[#E50914]">
          <span>FINAL BILL</span>
          <span>GENERATED</span>
        </div>
      </div>
    </div>
  );
}

function LinuxUniGrovaPreview() {
  const [cmd, setCmd] = useState<'ls' | 'pwd' | 'whoami'>('ls');
  const outputs: Record<'ls' | 'pwd' | 'whoami', string> = {
    ls: 'notes.txt  scripts/  linux-guides/  unigrova-lab/',
    pwd: '/home/learner/linux-unigrova',
    whoami: 'unigrova-student (browser-linux-env)',
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#08090D] p-4 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#E50914]">
          <Terminal className="h-3.5 w-3.5" />
          linuxunigrova.in
        </span>
        <div className="flex items-center gap-1">
          {(['ls', 'pwd', 'whoami'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCmd(item)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                cmd === item
                  ? 'bg-[#E50914] text-white'
                  : 'bg-white/[0.06] text-[#A1A8BD] hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 space-y-1.5 text-[11px]">
        <p className="text-white">
          <span className="font-semibold text-[#E50914]">learner@unigrova</span>
          <span className="text-[#8C93A8]">:~$ </span>
          <span className="font-semibold">{cmd}</span>
          <span className="anim-cursor-blink ml-0.5 inline-block h-3 w-1.5 align-middle bg-[#E50914]" />
        </p>
        <p className="rounded-lg bg-white/[0.04] px-2.5 py-2 text-[#B4BACD]">{outputs[cmd]}</p>
      </div>
    </div>
  );
}

function BackendRepoPreview({ commits }: { commits: GitHubCommitSummary[] }) {
  const latest = commits[0];
  return (
    <div className="rounded-xl border border-white/10 bg-[#08090D] p-4 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#E50914]">
          <GitBranch className="h-3.5 w-3.5" />
          tannukumari2790-lang/backend
        </span>
        <span className="text-[11px] text-[#9DA4B8]">Public Repo</span>
      </div>
      <div className="mt-3 space-y-2 text-[11px]">
        {latest ? (
          <>
            <div className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.04] px-2.5 py-2">
              <span className="truncate font-semibold text-white">{latest.message}</span>
              <span className="shrink-0 text-[#E50914]">{latest.shortSha}</span>
            </div>
            <p className="text-[#9DA4B8]">
              Author: {latest.authorName}
              {latest.date ? ` · ${formatIsoDateShort(latest.date)}` : ''}
            </p>
          </>
        ) : (
          <p className="rounded-lg bg-white/[0.04] px-2.5 py-2 text-[#9DA4B8]">
            Connected to public GitHub repository commit feed for live updates.
          </p>
        )}
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: VerifiedProject;
  repoMeta?: GitHubRepoSummary;
  commits: GitHubCommitSummary[];
  onExplore: (project: VerifiedProject) => void;
}

function ProjectCard3D({ project, repoMeta, commits, onExplore }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 5).toFixed(2)),
      ry: Number((nx * 6).toFixed(2)),
    });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms ease-out',
      }}
      className="proj-reveal group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#12141C] p-6 transition-colors hover:border-[#E50914]/55 hover:bg-[#161923] sm:p-7"
    >
      {/* Top Crimson Accent Hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E50914] via-[#B81D24] to-transparent"
      />

      <div>
        {/* Clean Unboxed Metadata Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#9DA4B8]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[#E50914] tabular-nums">{project.index}.</span>
            <span>{project.categoryLabel}</span>
            {repoMeta?.language && (
              <>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono text-white">{repoMeta.language}</span>
              </>
            )}
          </div>
          {repoMeta?.updatedAt && (
            <span className="font-mono text-[11px] font-normal text-[#8C93A8]">
              Updated {formatIsoDateShort(repoMeta.updatedAt)}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A8BD]">{project.summary}</p>

        {/* Interactive Code/SVG Preview (No Photos / No Generated Images) */}
        <div className="mt-5">
          {project.previewType === 'disk' && <DiskSchedulingPreview />}
          {project.previewType === 'billing' && <BillingCPreview />}
          {project.previewType === 'linux' && <LinuxUniGrovaPreview />}
          {project.previewType === 'backend' && <BackendRepoPreview commits={commits} />}
        </div>

        <ul className="mt-5 space-y-1.5 text-sm text-[#B4BACD]">
          {project.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="text-[#E50914]">
                —
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Distinct Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#08090D] transition-colors hover:bg-white/90 whitespace-nowrap shrink-0"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {project.liveLabel ?? 'Live Demo'}
          </a>
        )}

        {project.sourceUrl && (
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E50914]/60 hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <Code2 className="h-3.5 w-3.5 text-[#E50914]" />
            {project.sourceLabel ?? 'Source Code'}
          </a>
        )}

        {project.commitsUrl && (
          <a
            href={project.commitsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#E50914]/35 bg-[#E50914]/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E50914]/30 whitespace-nowrap shrink-0"
          >
            <GitCommitHorizontal className="h-3.5 w-3.5 text-[#E50914]" />
            Commits
          </a>
        )}

        <button
          type="button"
          onClick={() => onExplore(project)}
          className="ml-auto inline-flex min-h-[42px] items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold text-[#A1A8BD] transition-colors hover:bg-white/[0.06] hover:text-white whitespace-nowrap shrink-0"
        >
          <Compass className="h-3.5 w-3.5 text-[#E50914]" />
          Details
        </button>
      </div>
    </article>
  );
}

interface ProjectsShowcaseSectionProps {
  github: GitHubActivityPayload;
  onRefreshGitHub: () => void;
}

export function ProjectsShowcaseSection({
  github,
  onRefreshGitHub,
}: ProjectsShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [category, setCategory] = useState<ProjectCategoryId>('all');
  const [activeProject, setActiveProject] = useState<VerifiedProject | null>(null);

  const visibleProjects = useMemo(
    () => filterVerifiedProjects(VERIFIED_PROJECTS, category),
    [category]
  );

  const repoByName = useMemo(() => {
    const map = new Map<string, GitHubRepoSummary>();
    for (const r of github.repos) {
      map.set(r.name.toLowerCase(), r);
    }
    return map;
  }, [github.repos]);

  const availableLanguages = useMemo(() => {
    const set = new Set<string>();
    for (const r of github.repos) {
      if (r.language) set.add(r.language);
    }
    return Array.from(set);
  }, [github.repos]);

  useSectionScrollReveal(sectionRef, { selector: '.proj-reveal', y: 34, duration: 0.68, stagger: 0.08 });

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-t border-white/8 bg-[#0B0D14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Header & Category Filters */}
        <div className="proj-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
              Originals · Verified Engineering Work
            </p>
            <h2 className="mt-3 font-cinema text-4xl tracking-[0.03em] text-white text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
              REAL PROJECTS IN <span className="text-[#E50914]">OS, C, LINUX &amp; BACKEND.</span>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter real projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#12141C] p-1.5"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 sm:text-sm ${
                    active
                      ? 'bg-[#E50914] text-white shadow-sm'
                      : 'text-[#A1A8BD] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column 3D Interactive Project Cards (NO IMAGES) */}
        <div
          data-testid="projects-grid"
          data-count={visibleProjects.length}
          className="mt-10 grid gap-7 lg:grid-cols-2"
        >
          {visibleProjects.map((project) => {
            const repoMeta = project.repoName
              ? repoByName.get(project.repoName.toLowerCase())
              : undefined;
            return (
              <ProjectCard3D
                key={project.id}
                project={project}
                repoMeta={repoMeta}
                commits={github.backendCommits}
                onExplore={setActiveProject}
              />
            );
          })}
        </div>

        {/* Integrated Real GitHub Activity Showcase */}
        <div
          id="github"
          className="proj-reveal mt-16 scroll-mt-20 rounded-2xl border border-white/10 bg-[#12141C] p-6 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
                Live GitHub Activity · @{GITHUB_USERNAME}
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Public repositories, languages, and recent commits.
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#08090D] transition-colors hover:bg-white/90 whitespace-nowrap shrink-0 sm:text-sm"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={GITHUB_BACKEND_COMMITS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E50914]/60 whitespace-nowrap shrink-0 sm:text-sm"
              >
                Backend Commits
                <ArrowUpRight className="h-4 w-4 text-[#E50914]" />
              </a>
              <button
                type="button"
                onClick={onRefreshGitHub}
                disabled={github.status === 'loading'}
                aria-label="Refresh public GitHub activity"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#A1A8BD] transition-colors hover:border-white/35 hover:text-white disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${github.status === 'loading' ? 'animate-spin' : ''}`}
                />
                Refresh
              </button>
            </div>
          </div>

          {github.status === 'loading' ? (
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-24 animate-pulse rounded-xl border border-white/8 bg-[#08090D]"
                />
              ))}
            </div>
          ) : github.status === 'unavailable' ? (
            <div className="mt-7 rounded-xl border border-white/10 bg-[#08090D] p-6">
              <p className="text-sm font-semibold text-white">
                Live GitHub API data is temporarily unavailable.
              </p>
              <p className="mt-1.5 text-sm text-[#9DA4B8]">
                View repositories and commit history directly on{' '}
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E50914] underline"
                >
                  github.com/{GITHUB_USERNAME}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="mt-7 space-y-7">
              {/* Verified Real Profile Stats (Zero Fabricated Numbers) */}
              {github.profile && (
                <div
                  data-testid="github-profile-stats"
                  className="grid gap-4 sm:grid-cols-3"
                >
                  <div className="rounded-xl border border-white/10 bg-[#08090D] p-5">
                    <p className="text-xs font-semibold text-[#8C93A8]">GitHub Username</p>
                    <p className="mt-1.5 font-mono text-base font-bold text-white">
                      @{github.profile.login}
                    </p>
                    {github.profile.createdAt && (
                      <p className="mt-1 text-xs text-[#E50914]">
                        Joined {formatIsoDateShort(github.profile.createdAt)}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#08090D] p-5">
                    <p className="text-xs font-semibold text-[#8C93A8]">Public Repositories</p>
                    <p className="mt-1.5 font-display text-3xl font-extrabold text-[#E50914] tabular-nums">
                      {github.profile.publicRepos}
                    </p>
                    <p className="mt-1 text-xs text-[#8C93A8]">Loaded live from GitHub API</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#08090D] p-5">
                    <p className="text-xs font-semibold text-[#8C93A8]">
                      Available Languages · Followers
                    </p>
                    <p className="mt-1.5 font-mono text-sm font-bold text-white">
                      {availableLanguages.length > 0
                        ? availableLanguages.join(' · ')
                        : 'Public Repositories'}
                    </p>
                    <p className="mt-1 text-xs text-[#8C93A8] tabular-nums">
                      Followers: {github.profile.followers} · Following: {github.profile.following}
                    </p>
                  </div>
                </div>
              )}

              {/* Repositories & Commits Split */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="font-display text-base font-bold text-white">
                      Public Repositories
                    </h4>
                    <span className="font-mono text-xs text-[#8C93A8] tabular-nums">
                      {github.repos.length} repositories
                    </span>
                  </div>

                  <div
                    data-testid="github-repos-list"
                    className="divide-y divide-white/8 overflow-hidden rounded-xl border border-white/10 bg-[#08090D]"
                  >
                    {github.repos.map((repo) => (
                      <div
                        key={repo.id}
                        className="flex flex-col justify-between gap-2.5 p-4 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <a
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block truncate text-sm font-bold text-white hover:text-[#E50914]"
                          >
                            {repo.name}
                          </a>
                          {repo.description && (
                            <p className="mt-0.5 line-clamp-2 text-xs text-[#9DA4B8]">
                              {repo.description}
                            </p>
                          )}
                          <p className="mt-1 font-mono text-[11px] text-[#8C93A8] tabular-nums">
                            {repo.language ? `${repo.language} · ` : ''}
                            Stars {repo.stargazersCount} · Forks {repo.forksCount}
                            {repo.updatedAt ? ` · Updated ${formatIsoDateShort(repo.updatedAt)}` : ''}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-bold text-[#E50914] hover:underline whitespace-nowrap"
                            >
                              Demo
                            </a>
                          )}
                          <a
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#E50914] whitespace-nowrap"
                          >
                            Source
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="font-display text-base font-bold text-white">
                      Recent Backend Commits
                    </h4>
                    <a
                      href={GITHUB_BACKEND_COMMITS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#E50914] hover:underline"
                    >
                      All commits
                    </a>
                  </div>

                  <div
                    data-testid="github-commits-list"
                    className="divide-y divide-white/8 overflow-hidden rounded-xl border border-white/10 bg-[#08090D]"
                  >
                    {github.backendCommits.length > 0 ? (
                      github.backendCommits.map((commit) => (
                        <a
                          key={commit.sha}
                          href={commit.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-4 transition-colors hover:bg-white/[0.03]"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold text-white">{commit.message}</p>
                            <span className="shrink-0 font-mono text-xs font-semibold text-[#E50914]">
                              {commit.shortSha}
                            </span>
                          </div>
                          <p className="mt-1 font-mono text-[11px] text-[#8C93A8]">
                            {commit.authorName}
                            {commit.date ? ` · ${formatIsoDateShort(commit.date)}` : ''}
                          </p>
                        </a>
                      ))
                    ) : (
                      <p className="p-4 text-xs text-[#9DA4B8]">
                        No public commits returned right now. View full commit history directly on
                        GitHub.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dark Cinema Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#12141C] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#E50914] uppercase">
                  {activeProject.categoryLabel}
                </p>
                <h3
                  id="project-detail-title"
                  className="mt-1.5 font-display text-2xl font-extrabold text-white"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white hover:border-[#E50914] hover:bg-[#E50914]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#B4BACD]">{activeProject.summary}</p>

            <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-white">
              {activeProject.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#E50914]">
                    —
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#08090D] hover:bg-white/90"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {activeProject.liveLabel ?? 'Live Demo'}
                </a>
              )}
              {activeProject.sourceUrl && (
                <a
                  href={activeProject.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white hover:border-[#E50914]"
                >
                  <Code2 className="h-3.5 w-3.5 text-[#E50914]" />
                  {activeProject.sourceLabel ?? 'Source Code'}
                </a>
              )}
              {activeProject.commitsUrl && (
                <a
                  href={activeProject.commitsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#E50914]/40 bg-[#E50914]/15 px-4 py-2 text-xs font-semibold text-white"
                >
                  <GitCommitHorizontal className="h-3.5 w-3.5 text-[#E50914]" />
                  Commit History
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
