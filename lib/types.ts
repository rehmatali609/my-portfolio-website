export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  /** e.g. 'Completed', 'In progress', 'Hackathon prototype' */
  status?: string;
  statusNote?: string;
  problem?: string;
  implementation?: string[];
  results?: string;
  award?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  period?: string;
  team?: string;
  /** Figure shown in light theme (and dark theme when imageDark is absent). */
  image?: string;
  imageDark?: string;
  imageAlt?: string;
  /** 'light' = the figure has its own light background, framed the same in both themes. */
  imageTheme?: 'light' | 'dark';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  /** YYYY-MM, used for sorting */
  start: string;
  /** YYYY-MM; absent = ongoing */
  end?: string;
  /** Keep at the end of the ongoing group */
  pinLast?: boolean;
  location?: string;
  supervisors?: string;
  description: string;
  bullets: string[];
  tags: string[];
}

export type SkillLevel = 'hands-on' | 'familiar';

export interface SkillCategory {
  category: string;
  skills: { name: string; level: SkillLevel }[];
}

export interface Award {
  title: string;
  subtitle: string;
  group: 'competition' | 'leadership';
}

export interface ResearchProject {
  title: string;
  collaborators: string;
  status: string;
  period: string;
  supervisors: string;
  overview: string;
  areas: string[];
  objectives: string[];
  phases: { phase: string; details: string }[];
  tools: string[];
  tags: string[];
}

export interface Certification {
  id: string;
  number?: number;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  skills?: string[];
  description?: string;
  category?: string;
  credentialUrl?: string;
  highlight?: boolean;
}

export interface StatLabel {
  label: string;
  value: string;
  targetId: string;
  description: string;
  iconName: string;
}

export interface Recommendation {
  id: string;
  name: string;
  isVerified?: boolean;
  connection: string;
  role: string;
  dateAndRelation: string;
  text: string[];
  initials: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'tiktok' | 'instagram' | 'youtube' | 'facebook' | 'twitter' | 'linkedin' | 'github';
  handle: string;
}
