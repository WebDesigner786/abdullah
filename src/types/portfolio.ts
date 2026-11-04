export interface GitHubRepository {
  id: number;
  name: string;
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
}

export type RepositorySummaryStatus = 'ready' | 'not-configured' | 'unavailable';

export interface GitHubRepositoryDetails {
  summary: string | null;
  summaryStatus: RepositorySummaryStatus;
  deploymentUrls: string[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  highlights: string[];
  status: 'completed' | 'current' | 'upcoming';
  icon: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: {
    name: string;
    levelDescription: string;
    highlight?: boolean;
    tag?: string;
  }[];
}

export interface MindsetPrinciple {
  id: number;
  title: string;
  quote: string;
  detail: string;
  icon: string;
}

export interface FutureVisionStage {
  phase: string;
  timeframe: string;
  title: string;
  description: string;
  focusAreas: string[];
  mindsetNote: string;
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
