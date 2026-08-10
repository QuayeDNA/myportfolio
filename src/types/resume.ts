import type { ReactNode } from "react";

export interface ResumeContact {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  profileImage?: string;
  linkedin?: string;
}

export interface ResumeSkillCategory {
  title: string;
  icon: ReactNode;
  skills: string[];
}

export interface ResumeExperience {
  title: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  duration: string;
  grade?: string;
  status?: string;
}

export interface ResumeCertification {
  name: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface ResumeAdditional {
  languages: string[];
  interests: string[];
  tools: string[];
}

export interface ResumeData {
  contact: ResumeContact;
  summary: string;
  skills: ResumeSkillCategory[];
  experience: ResumeExperience[];
  education: ResumeEducation[];
  certifications: ResumeCertification[];
  additional: ResumeAdditional;
}