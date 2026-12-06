export interface GitHubRepository {
  id: number | string;
  name: string;
  /** Account login that owns the repository. */
  owner?: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics: string[];
  archived: boolean;
  fork: boolean;
  created_at: string;
  pushed_at: string | null;
  /** Repository size in KB (GitHub REST only). */
  size?: number;
  /** True when `homepage` was checked and answered successfully (from /api/repositories). */
  live_verified?: boolean;
  /** Quality score from /api/repositories. */
  score?: number;
}

export type RepositorySummaryStatus = 'ready' | 'fallback';

export interface GitHubRepositoryDetails {
  summary: string | null;
  summaryStatus: RepositorySummaryStatus;
  deploymentUrls: string[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    levelDescription: string;
  }[];
}

export interface SocialLink {
  name: string;
  label: string;
  url: string;
  icon: string;
  handle: string;
  actionText?: string;
  isCopyable?: boolean;
  valueToCopy?: string;
}
