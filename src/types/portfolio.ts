export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'AI / SaaS' | 'Web' | 'Experiment' | 'University';
  tags: string[];
  status: 'Live Prototype' | 'In the Lab' | 'Concept' | 'Active Exploration';
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  highlights: string[];
  metricsOrState?: string;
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
