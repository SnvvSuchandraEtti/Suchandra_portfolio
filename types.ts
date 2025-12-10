import { LucideIcon } from 'lucide-react';

export interface ProjectStats {
  label: string;
  value: string;
  icon: string; // Name of the Lucide icon to render dynamically
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  imageUrl: string;
  demoUrl?: string;
  repoUrl?: string;
  date: string;
  stats?: ProjectStats[];
  features?: string[];
  challenges?: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  mentor?: string;
  skills: string[];
  logo?: string;
}

export interface Skill {
  name: string;
  icon: LucideIcon;
  category: 'Languages' | 'Frameworks' | 'Cloud/DB' | 'Tools';
  proficiency: number;
  color: string; // Brand color hex
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  pdfUrl?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isThinking?: boolean;
}