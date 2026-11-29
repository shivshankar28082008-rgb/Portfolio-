import type {
  CreativeCategoryId,
  CreativeShowcaseItem,
  ProjectCategoryId,
  UniGrovaStoryChapter,
  VerifiedProject,
} from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  htmlUrl: string;
  description: string;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  homepage: string | null;
}

export interface GitHubCommitSummary {
  sha: string;
  shortSha: string;
  message: string;
  date: string;
  htmlUrl: string;
  authorName: string;
}

export function getUniGrovaStoryChapter(
  chapters: UniGrovaStoryChapter[],
  id: string
): UniGrovaStoryChapter {
  return chapters.find((chapter) => chapter.id === id) ?? chapters[0];
}

export function filterVerifiedProjects(
  projects: VerifiedProject[],
  category: ProjectCategoryId
): VerifiedProject[] {
  if (category === 'all') return projects;
  return projects.filter((project) => project.category === category);
}

export function filterCreativeItems(
  items: CreativeShowcaseItem[],
  category: CreativeCategoryId
): CreativeShowcaseItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function computeDiskSeekSequence(
  requests: number[],
  headStart: number,
  algorithm: 'FCFS' | 'SSTF' | 'SCAN'
): { order: number[]; totalSeek: number } {
  if (requests.length === 0) {
    return { order: [headStart], totalSeek: 0 };
  }

  let order: number[] = [headStart];
  if (algorithm === 'FCFS') {
    order = [headStart, ...requests];
  } else if (algorithm === 'SSTF') {
    const remaining = [...requests];
    let current = headStart;
    while (remaining.length > 0) {
      let bestIdx = 0;
      let bestDist = Math.abs(remaining[0] - current);
      for (let i = 1; i < remaining.length; i++) {
        const d = Math.abs(remaining[i] - current);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      current = remaining.splice(bestIdx, 1)[0];
      order.push(current);
    }
  } else {
    // SCAN moving upward then reversing
    const above = requests.filter((r) => r >= headStart).sort((a, b) => a - b);
    const below = requests.filter((r) => r < headStart).sort((a, b) => b - a);
    order = [headStart, ...above, ...below];
  }

  let totalSeek = 0;
  for (let i = 1; i < order.length; i++) {
    totalSeek += Math.abs(order[i] - order[i - 1]);
  }
  return { order, totalSeek };
}

export function normalizeGitHubRepos(raw: unknown): GitHubRepoSummary[] {
  if (!Array.isArray(raw)) return [];
  const results: GitHubRepoSummary[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const r = item as Record<string, unknown>;
    if (typeof r.id !== 'number' || typeof r.name !== 'string' || typeof r.html_url !== 'string') {
      continue;
    }
    results.push({
      id: r.id,
      name: r.name,
      htmlUrl: r.html_url,
      description: typeof r.description === 'string' ? r.description.trim() : '',
      language: typeof r.language === 'string' && r.language.trim() ? r.language.trim() : null,
      stargazersCount: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
      forksCount: typeof r.forks_count === 'number' ? r.forks_count : 0,
      updatedAt: typeof r.updated_at === 'string' ? r.updated_at : '',
      homepage: typeof r.homepage === 'string' && r.homepage.trim() ? r.homepage.trim() : null,
    });
  }
  return results;
}

export function normalizeGitHubCommits(raw: unknown): GitHubCommitSummary[] {
  if (!Array.isArray(raw)) return [];
  const results: GitHubCommitSummary[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const entry = item as Record<string, unknown>;
    const sha = typeof entry.sha === 'string' ? entry.sha : '';
    const htmlUrl = typeof entry.html_url === 'string' ? entry.html_url : '';
    const commitObj =
      entry.commit && typeof entry.commit === 'object'
        ? (entry.commit as Record<string, unknown>)
        : null;
    if (!sha || !htmlUrl || !commitObj) continue;

    const fullMsg = typeof commitObj.message === 'string' ? commitObj.message.trim() : '';
    const firstLine = fullMsg.split('\n')[0] || 'Commit update';
    const authorObj =
      commitObj.author && typeof commitObj.author === 'object'
        ? (commitObj.author as Record<string, unknown>)
        : null;
    const date = authorObj && typeof authorObj.date === 'string' ? authorObj.date : '';
    const authorName =
      authorObj && typeof authorObj.name === 'string' && authorObj.name.trim()
        ? authorObj.name.trim()
        : 'tannukumari2790-lang';

    results.push({
      sha,
      shortSha: sha.slice(0, 7),
      message: firstLine,
      date,
      htmlUrl,
      authorName,
    });
  }
  return results;
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.length < 12) {
    errors.message = 'Please share a brief note (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
