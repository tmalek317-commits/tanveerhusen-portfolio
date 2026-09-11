export interface Project {
  id: string;
  name: string;
  category: string;
  technology: string[];
  description: string;
  keyFeatures: string[];
  contribution: string;
  workflow: string[];
  secondaryWorkflow?: string[];
  featured: boolean;
}

export interface AdditionalProject {
  name: string;
  category: string;
}

export interface SkillGroup {
  category: string;
  items: {
    name: string;
    level?: 'Primary' | 'Working Knowledge' | 'Basic';
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  position: string;
  period: string;
  description: string;
  responsibilities: string[];
  timelineSteps: string[];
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
