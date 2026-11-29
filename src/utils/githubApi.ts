import { GITHUB_USERNAME } from '../data/portfolioData';
import {
  normalizeGitHubCommits,
  normalizeGitHubRepos,
  type GitHubCommitSummary,
  type GitHubRepoSummary,
} from './portfolioLogic';

export interface GitHubProfileSummary {
  login: string;
  htmlUrl: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
}

export interface GitHubActivityPayload {
  profile: GitHubProfileSummary | null;
  repos: GitHubRepoSummary[];
  backendCommits: GitHubCommitSummary[];
  status: 'loading' | 'ready' | 'unavailable';
}

export async function fetchPublicGitHubActivity(
  signal?: AbortSignal
): Promise<Omit<GitHubActivityPayload, 'status'> & { ok: boolean }> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
  };

  try {
    const [profileRes, reposRes, commitsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers, signal }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=20&sort=updated`, {
        headers,
        signal,
      }),
      fetch(
        `https://api.github.com/repos/${GITHUB_USERNAME}/backend/commits?author=${GITHUB_USERNAME}&per_page=8`,
        { headers, signal }
      ),
    ]);

    let profile: GitHubProfileSummary | null = null;
    if (profileRes.ok) {
      const p = (await profileRes.json()) as Record<string, unknown>;
      if (typeof p.login === 'string' && typeof p.html_url === 'string') {
        profile = {
          login: p.login,
          htmlUrl: p.html_url,
          avatarUrl: typeof p.avatar_url === 'string' ? p.avatar_url : '',
          publicRepos: typeof p.public_repos === 'number' ? p.public_repos : 0,
          followers: typeof p.followers === 'number' ? p.followers : 0,
          following: typeof p.following === 'number' ? p.following : 0,
          createdAt: typeof p.created_at === 'string' ? p.created_at : '',
        };
      }
    }

    const repos = reposRes.ok ? normalizeGitHubRepos(await reposRes.json()) : [];
    const backendCommits = commitsRes.ok ? normalizeGitHubCommits(await commitsRes.json()) : [];

    const ok = Boolean(profile || repos.length > 0 || backendCommits.length > 0);
    return { profile, repos, backendCommits, ok };
  } catch {
    return { profile: null, repos: [], backendCommits: [], ok: false };
  }
}

export function formatIsoDateShort(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
