// Skill types for the left sidebar
export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  category: 'design' | 'software' | 'technical' | 'gamedev';
}

// Skill category type
export type SkillCategory = 'design' | 'software' | 'technical' | 'gamedev';

// Skills by category structure
export interface SkillsByCategory {
  design: Array<Omit<Skill, 'category'>>;
  software: Array<Omit<Skill, 'category'>>;
  technical: Array<Omit<Skill, 'category'>>;
  gamedev: Array<Omit<Skill, 'category'>>;
}

// Navigation item types for the right sidebar
export interface NavItem {
  id: string;
  label: string;
  icon: string; // Lucide icon name
  path: string;
  tooltip: string;
}

// Page types
export interface Page {
  id: string;
  title: string;
  path: string;
  component: React.ComponentType;
}

// Project types (for future use)
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

// Education types (for future use)
export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

// Experience types (for future use)
export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
}
