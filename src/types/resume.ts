// ─── Resume Data Types ───────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  link: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link: string;
}

export type TemplateType = "modern" | "classic" | "creative";

export interface ResumeTheme {
  template: TemplateType;
  accentColor: string;
  fontFamily: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  sectionOrder: string[];
  theme: ResumeTheme;
}

// ─── Section Metadata ────────────────────────────────────────────────────────

export const SECTION_META: Record<string, { label: string; icon: string }> = {
  summary: { label: "Professional Summary", icon: "FileText" },
  experience: { label: "Work Experience", icon: "Briefcase" },
  education: { label: "Education", icon: "GraduationCap" },
  skills: { label: "Skills", icon: "Wrench" },
  projects: { label: "Projects", icon: "FolderGit2" },
  certifications: { label: "Certifications", icon: "Award" },
};

// ─── Defaults ────────────────────────────────────────────────────────────────

export const DEFAULT_RESUME: ResumeData = {
  personalInfo: {
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  sectionOrder: [
    "summary",
    "experience",
    "education",
    "skills",
    "projects",
    "certifications",
  ],
  theme: {
    template: "modern",
    accentColor: "#6366f1",
    fontFamily: "Inter",
  },
};

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
