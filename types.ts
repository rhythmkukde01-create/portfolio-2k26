
export interface Project {
  title: string;
  description: string;
  tags: string[];
  features: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  achievements: string[];
}
