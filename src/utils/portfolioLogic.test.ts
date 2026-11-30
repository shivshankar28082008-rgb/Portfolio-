import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CREATIVE_PORTFOLIO_ITEMS,
  UNIGROVA_PILLARS,
  UNIGROVA_STORY_CHAPTERS,
  VERIFIED_PROJECTS,
} from '../data/portfolioData';
import { resolvePublicAsset } from './assetUrl';
import {
  formatCinemaTimecode,
  getIntroActAtTime,
  getMontagePortraitIndex,
  INTRO_SEQUENCE_ACTS,
  INTRO_SEQUENCE_DURATION_MS,
} from './introSequence';
import {
  computeDiskSeekSequence,
  filterCreativeItems,
  filterVerifiedProjects,
  getUniGrovaStoryChapter,
  normalizeGitHubCommits,
  normalizeGitHubRepos,
  validateContactForm,
} from './portfolioLogic';

test('UniGrova narrative chapters and pillars are well-formed and selectable', () => {
  assert.equal(UNIGROVA_STORY_CHAPTERS.length, 4);
  assert.equal(UNIGROVA_PILLARS.length, 4);

  const selected = getUniGrovaStoryChapter(UNIGROVA_STORY_CHAPTERS, 'ceo-direction');
  assert.equal(selected.id, 'ceo-direction');
  assert.ok(selected.body.includes('Tannu Kumari'));

  const fallback = getUniGrovaStoryChapter(UNIGROVA_STORY_CHAPTERS, 'unknown');
  assert.equal(fallback.id, UNIGROVA_STORY_CHAPTERS[0].id);
});

test('verified real projects filter cleanly and keep exact external URLs intact', () => {
  assert.equal(filterVerifiedProjects(VERIFIED_PROJECTS, 'all').length, 4);
  assert.equal(filterVerifiedProjects(VERIFIED_PROJECTS, 'os').length, 1);
  assert.equal(filterVerifiedProjects(VERIFIED_PROJECTS, 'c-programming').length, 1);
  assert.equal(filterVerifiedProjects(VERIFIED_PROJECTS, 'linux-web').length, 1);
  assert.equal(filterVerifiedProjects(VERIFIED_PROJECTS, 'backend').length, 1);

  const disk = VERIFIED_PROJECTS.find((p) => p.id === 'disk-scheduling');
  assert.equal(
    disk?.liveUrl,
    'https://tannukumari2790-lang.github.io/Disk-Scheduling-Algorithm-Calculator/'
  );
  const linux = VERIFIED_PROJECTS.find((p) => p.id === 'linux-unigrova');
  assert.equal(linux?.liveUrl, 'https://linuxunigrova.in/');
});

test('disk scheduling preview math computes accurate seek distances', () => {
  const fcfs = computeDiskSeekSequence([98, 183, 37], 53, 'FCFS');
  assert.deepEqual(fcfs.order, [53, 98, 183, 37]);
  assert.equal(fcfs.totalSeek, 45 + 85 + 146);

  const sstf = computeDiskSeekSequence([98, 183, 37], 53, 'SSTF');
  assert.deepEqual(sstf.order, [53, 37, 98, 183]);
  assert.equal(sstf.totalSeek, 16 + 61 + 85);
});

test('creative portfolio filters by discipline', () => {
  assert.equal(filterCreativeItems(CREATIVE_PORTFOLIO_ITEMS, 'all').length, 7);
  assert.equal(filterCreativeItems(CREATIVE_PORTFOLIO_ITEMS, 'web').length, 2);
  assert.equal(filterCreativeItems(CREATIVE_PORTFOLIO_ITEMS, 'canva').length, 2);
  assert.equal(filterCreativeItems(CREATIVE_PORTFOLIO_ITEMS, 'video').length, 1);
  assert.equal(filterCreativeItems(CREATIVE_PORTFOLIO_ITEMS, 'branding').length, 2);
});

test('GitHub normalizers never fabricate missing languages or malformed entries', () => {
  const repos = normalizeGitHubRepos([
    {
      id: 1,
      name: 'Billing-System-C',
      html_url: 'https://github.com/tannukumari2790-lang/Billing-System-C',
      description: 'Billing System in C',
      language: 'C',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-09-20T00:00:00Z',
    },
    {
      id: 2,
      name: 'backend',
      html_url: 'https://github.com/tannukumari2790-lang/backend',
      description: null,
      language: null,
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-08-29T00:00:00Z',
    },
    { invalid: true },
  ]);
  assert.equal(repos.length, 2);
  assert.equal(repos[0].language, 'C');
  assert.equal(repos[1].language, null);

  const commits = normalizeGitHubCommits([
    {
      sha: 'cce3e78abcdef123456',
      html_url: 'https://github.com/tannukumari2790-lang/backend/commit/cce3e78',
      commit: {
        message: 'Initial commit\nDetails',
        author: { name: 'tannukumari2790-lang', date: '2026-08-29T07:43:53Z' },
      },
    },
  ]);
  assert.equal(commits.length, 1);
  assert.equal(commits[0].shortSha, 'cce3e78');
  assert.equal(commits[0].message, 'Initial commit');
});

test('contact form validation rejects invalid inputs and accepts valid briefs', () => {
  const bad = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    topic: 'UniGrova Collaboration',
    message: 'Too short',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.message);

  const good = validateContactForm({
    name: 'Riya Sharma',
    email: 'riya@example.com',
    topic: 'UniGrova Collaboration',
    message: 'Interested in collaborating on educational digital tools with UniGrova.',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('15-second intro sequence timeline spans 15000ms across 6 contiguous acts and cycles all 4 portraits', () => {
  assert.equal(INTRO_SEQUENCE_DURATION_MS, 15000);
  assert.equal(INTRO_SEQUENCE_ACTS.length, 6);
  assert.equal(INTRO_SEQUENCE_ACTS[0].startMs, 0);
  assert.equal(INTRO_SEQUENCE_ACTS[INTRO_SEQUENCE_ACTS.length - 1].endMs, 15000);

  for (let i = 1; i < INTRO_SEQUENCE_ACTS.length; i++) {
    assert.equal(INTRO_SEQUENCE_ACTS[i].startMs, INTRO_SEQUENCE_ACTS[i - 1].endMs);
  }

  assert.equal(getIntroActAtTime(0).act.id, 'ignition');
  assert.equal(getIntroActAtTime(3200).act.id, 'identity');
  assert.equal(getIntroActAtTime(6500).act.id, 'montage');
  assert.equal(getIntroActAtTime(10400).act.id, 'originals');
  assert.equal(getIntroActAtTime(12500).act.id, 'finale');
  assert.equal(getIntroActAtTime(14200).act.id, 'reveal');
  assert.equal(getIntroActAtTime(15000).totalProgress, 1);

  assert.equal(getMontagePortraitIndex(5500, 4), 0);
  assert.equal(getMontagePortraitIndex(6600, 4), 1);
  assert.equal(getMontagePortraitIndex(7700, 4), 2);
  assert.equal(getMontagePortraitIndex(8800, 4), 3);

  assert.equal(formatCinemaTimecode(0), '00:00 / 00:15');
  assert.equal(formatCinemaTimecode(8400), '00:08 / 00:15');
  assert.equal(formatCinemaTimecode(15000), '00:15 / 00:15');
});

test('resolvePublicAsset produces subpath-safe URLs for GitHub Pages and local dev', () => {
  assert.equal(
    resolvePublicAsset('/assets/aistudio/photo.jpg', './'),
    './assets/aistudio/photo.jpg'
  );
  assert.equal(
    resolvePublicAsset('assets/aistudio/photo.jpg', '/'),
    '/assets/aistudio/photo.jpg'
  );
  assert.equal(
    resolvePublicAsset('/assets/aistudio/photo.jpg', '/tannu-portfolio/'),
    '/tannu-portfolio/assets/aistudio/photo.jpg'
  );
  assert.equal(
    resolvePublicAsset('./assets/aistudio/photo.jpg', '/tannu-portfolio'),
    '/tannu-portfolio/assets/aistudio/photo.jpg'
  );
});



