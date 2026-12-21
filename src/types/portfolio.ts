export type SkillCategoryId = 'all' | 'genai' | 'ml' | 'data' | 'mlops';

export type ExperienceDomain =
  | 'All'
  | 'GenAI & Agents'
  | 'MLOps & Cloud'
  | 'Data & Streaming'
  | 'Vision & IoT'
  | 'Autonomous & Risk';

export type ProjectCategory = 'All' | 'Explainable AI' | 'Streaming' | 'Autonomous';

export interface ProfileInfo {
  firstName: string;
  lastName: string;
  fullName: string;
  headline: string;
  cardSubtitle: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  experienceBadge: string;
  bio: string;
  stats: Array<{
    value: string;
    label: string;
    detail: string;
  }>;
}

export interface SkillGroup {
  id: Exclude<SkillCategoryId, 'all'>;
  label: string;
  description: string;
  items: string[];
}

export interface LeadershipInfo {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface SummaryTrack {
  id: string;
  role: string;
  projectCount: string;
  highlights: string[];
}

export interface Initiative {
  id: string;
  title: string;
  domains: Array<Exclude<ExperienceDomain, 'All'>>;
  tech: string[];
  bullets: string[];
}

export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  location?: string;
  companyNote?: string;
  period: string;
  isCurrent?: boolean;
  initiatives: Initiative[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  url?: string;
  urlLabel?: string;
  referenceLink?: {
    label: string;
    url: string;
  };
  tech: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  project: string;
  score: string;
}
