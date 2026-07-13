export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  download?: string;
  featured: boolean;
  role: string;
}

export interface EducationEntry {
  degree: string;
  school: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  logo: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface StatItem {
  label: string;
  value: string;
  icon: string;
}
