export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  award?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  period?: string;
  team?: string;
  highlights?: string[];
  image?: string;
  imageAlt?: string;
  imageTheme?: 'light' | 'dark';
  status?: string;
  proofImage?: string;
  proofCaption?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  supervisors?: string;
  description: string;
  bullets: string[];
  tags: string[];
  proofImage?: string;
  proofCaption?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Award {
  title: string;
  subtitle: string;
  year?: string;
  highlight?: boolean;
  proofImage?: string;
  proofCaption?: string;
}

export interface ResearchProject {
  title: string;
  collaborators: string;
  overview: string;
  supervisors?: string;
  period?: string;
  focus?: string[];
  phases: {
    phase: string;
    details: string;
  }[];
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
  proofImage?: string;
  proofCaption?: string;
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



