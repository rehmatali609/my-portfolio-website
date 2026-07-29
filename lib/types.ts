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
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  supervisors?: string;
  description: string;
  bullets: string[];
  tags: string[];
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
}

export interface ResearchProject {
  title: string;
  collaborators: string;
  overview: string;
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
}


