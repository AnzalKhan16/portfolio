export type ProjectTier = 'major' | 'minor' | 'internship';

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  tier: ProjectTier;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  shortDescription: string;
  architectureOverview: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string;
  schematicType: 'topology' | 'matrix' | 'waveform' | 'lattice';
  metricsPlaceholder: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  type: 'achievement' | 'open-source' | 'experience' | 'hackathon';
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
  isFeaturedAchievement?: boolean;
  badgeText?: string;
}

export type IssueDomain =
  | 'bugs'
  | 'security-ci'
  | 'ui-motion'
  | 'architecture'
  | 'docs-types';

export interface SamplePullRequest {
  number: number;
  title: string;
  status: 'merged' | 'open' | 'closed';
  url: string;
}

export interface OpenSourceContribution {
  id: string;
  repo: string;
  owner: string;
  name: string;
  repoUrl: string;
  language: string;
  description: string;
  mergedPrs: number;
  openPrs: number;
  totalPrs: number;
  gssocApproved?: boolean;
  domains: IssueDomain[];
  issueTypesFixed: string[];
  summary: string;
  samplePrs: SamplePullRequest[];
}

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategoryId;
  role: string;
  context: string;
  relatedIds: string[];
  codeTag: string;
}

export type SkillCategoryId = 'frontend' | 'systems' | 'creative' | 'tooling';

export interface SkillCategory {
  id: SkillCategoryId;
  index: string;
  label: string;
  summary: string;
}

export interface ProfileConfig {
  name: string;
  firstName: string;
  lastName: string;
  handle: string;
  monogram: string;
  roleTitle: string;
  availabilityLabel: string;
  availabilityActive: boolean;
  locationLabel: string;
  coordinates: string;
  heroIntro: string;
  aboutHeadline: string;
  aboutBio: string[];
  aboutInterests: string[];
  aboutSpecs: { label: string; value: string }[];
  achievementBanner: {
    code: string;
    title: string;
    subtitle: string;
    program: string;
  };
  contact: {
    emailPlaceholder: string;
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    linkedinLabel: string;
  };
}
