export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: 'software' | 'design' | 'game' | 'academic';
  images: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  orientation?: 'portrait' | 'landscape' | 'square';
  year: string;
  status: 'completed' | 'in-progress' | 'concept';
  featured?: boolean;
}

export interface ProjectCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}
