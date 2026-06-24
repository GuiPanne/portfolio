export interface PersonalInfo {
  name: string;
  role: string;
  bio: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvPath: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location?: string;
  missions: string[];
}

export type ProjectCategory = "pro" | "iut" | "perso";

export interface Collaborator {
  name: string;
  githubUrl: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  richDescription?: string;
  category: ProjectCategory;
  language?: string;
  images: string[];
  githubUrl?: string;
  tags?: string[];
  collaborators?: Collaborator[];
}
