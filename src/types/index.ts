export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  technologies: string[];
  features: string[];
  link?: string;
  demoUrl?: string;
  githubUrl?: string;
  isPrivate: boolean;
}

export interface Skill {
  name: string;
  level: number; // 1-5
  category: 'languages' | 'frameworks' | 'databases' | 'aiTools' | 'other' | 'hardware';
}