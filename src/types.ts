export interface Screenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  technology: string[];
  description: string;
  keyFeatures: string[];
  contribution: string;
  workflow: string[];
  secondaryWorkflow?: { label: string; steps: string[] };
  cover: Screenshot;
  screens: Screenshot[];
  featured: boolean;
}

export interface AdditionalProject {
  name: string;
  category: string;
}

export interface SkillGroup {
  category: string;
  icon: 'Server' | 'Plug' | 'Monitor' | 'Database';
  items: {
    name: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  position: string;
  period: string;
  description: string;
  responsibilities: string[];
  note?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: string;
}

export interface ValueCard {
  title: string;
  description: string;
}

export interface DevelopmentStep {
  step: string;
  title: string;
  description: string;
}
