"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import {
  type ResumeData,
  type ExperienceItem,
  type EducationItem,
  type SkillCategory,
  type ProjectItem,
  type CertificationItem,
  type ResumeTheme,
  type PersonalInfo,
  DEFAULT_RESUME,
} from "@/types/resume";

// ─── Actions ────────────────────────────────────────────────────────────────

type ResumeAction =
  | { type: "SET_ALL"; payload: ResumeData }
  | { type: "UPDATE_PERSONAL_INFO"; payload: Partial<PersonalInfo> }
  | { type: "UPDATE_SUMMARY"; payload: string }
  | { type: "SET_EXPERIENCE"; payload: ExperienceItem[] }
  | { type: "ADD_EXPERIENCE"; payload: ExperienceItem }
  | { type: "UPDATE_EXPERIENCE"; payload: { id: string; data: Partial<ExperienceItem> } }
  | { type: "REMOVE_EXPERIENCE"; payload: string }
  | { type: "SET_EDUCATION"; payload: EducationItem[] }
  | { type: "ADD_EDUCATION"; payload: EducationItem }
  | { type: "UPDATE_EDUCATION"; payload: { id: string; data: Partial<EducationItem> } }
  | { type: "REMOVE_EDUCATION"; payload: string }
  | { type: "SET_SKILLS"; payload: SkillCategory[] }
  | { type: "ADD_SKILL_CATEGORY"; payload: SkillCategory }
  | { type: "UPDATE_SKILL_CATEGORY"; payload: { id: string; data: Partial<SkillCategory> } }
  | { type: "REMOVE_SKILL_CATEGORY"; payload: string }
  | { type: "SET_PROJECTS"; payload: ProjectItem[] }
  | { type: "ADD_PROJECT"; payload: ProjectItem }
  | { type: "UPDATE_PROJECT"; payload: { id: string; data: Partial<ProjectItem> } }
  | { type: "REMOVE_PROJECT"; payload: string }
  | { type: "SET_CERTIFICATIONS"; payload: CertificationItem[] }
  | { type: "ADD_CERTIFICATION"; payload: CertificationItem }
  | { type: "UPDATE_CERTIFICATION"; payload: { id: string; data: Partial<CertificationItem> } }
  | { type: "REMOVE_CERTIFICATION"; payload: string }
  | { type: "REORDER_SECTIONS"; payload: string[] }
  | { type: "UPDATE_THEME"; payload: Partial<ResumeTheme> }
  | { type: "RESET" };

// ─── Reducer ────────────────────────────────────────────────────────────────

function resumeReducer(state: ResumeData, action: ResumeAction): ResumeData {
  switch (action.type) {
    case "SET_ALL":
      return action.payload;

    case "UPDATE_PERSONAL_INFO":
      return { ...state, personalInfo: { ...state.personalInfo, ...action.payload } };

    case "UPDATE_SUMMARY":
      return { ...state, summary: action.payload };

    // ─── Experience ───
    case "SET_EXPERIENCE":
      return { ...state, experience: action.payload };
    case "ADD_EXPERIENCE":
      return { ...state, experience: [...state.experience, action.payload] };
    case "UPDATE_EXPERIENCE":
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.payload.id ? { ...e, ...action.payload.data } : e
        ),
      };
    case "REMOVE_EXPERIENCE":
      return { ...state, experience: state.experience.filter((e) => e.id !== action.payload) };

    // ─── Education ───
    case "SET_EDUCATION":
      return { ...state, education: action.payload };
    case "ADD_EDUCATION":
      return { ...state, education: [...state.education, action.payload] };
    case "UPDATE_EDUCATION":
      return {
        ...state,
        education: state.education.map((e) =>
          e.id === action.payload.id ? { ...e, ...action.payload.data } : e
        ),
      };
    case "REMOVE_EDUCATION":
      return { ...state, education: state.education.filter((e) => e.id !== action.payload) };

    // ─── Skills ───
    case "SET_SKILLS":
      return { ...state, skills: action.payload };
    case "ADD_SKILL_CATEGORY":
      return { ...state, skills: [...state.skills, action.payload] };
    case "UPDATE_SKILL_CATEGORY":
      return {
        ...state,
        skills: state.skills.map((s) =>
          s.id === action.payload.id ? { ...s, ...action.payload.data } : s
        ),
      };
    case "REMOVE_SKILL_CATEGORY":
      return { ...state, skills: state.skills.filter((s) => s.id !== action.payload) };

    // ─── Projects ───
    case "SET_PROJECTS":
      return { ...state, projects: action.payload };
    case "ADD_PROJECT":
      return { ...state, projects: [...state.projects, action.payload] };
    case "UPDATE_PROJECT":
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.id ? { ...p, ...action.payload.data } : p
        ),
      };
    case "REMOVE_PROJECT":
      return { ...state, projects: state.projects.filter((p) => p.id !== action.payload) };

    // ─── Certifications ───
    case "SET_CERTIFICATIONS":
      return { ...state, certifications: action.payload };
    case "ADD_CERTIFICATION":
      return { ...state, certifications: [...state.certifications, action.payload] };
    case "UPDATE_CERTIFICATION":
      return {
        ...state,
        certifications: state.certifications.map((c) =>
          c.id === action.payload.id ? { ...c, ...action.payload.data } : c
        ),
      };
    case "REMOVE_CERTIFICATION":
      return { ...state, certifications: state.certifications.filter((c) => c.id !== action.payload) };

    // ─── Section Order ───
    case "REORDER_SECTIONS":
      return { ...state, sectionOrder: action.payload };

    // ─── Theme ───
    case "UPDATE_THEME":
      return { ...state, theme: { ...state.theme, ...action.payload } };

    case "RESET":
      return DEFAULT_RESUME;

    default:
      return state;
  }
}

// ─── Context ────────────────────────────────────────────────────────────────

interface ResumeContextValue {
  resume: ResumeData;
  dispatch: React.Dispatch<ResumeAction>;
  isLoaded: boolean;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

const STORAGE_KEY = "resumeforge_data";

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, dispatch] = useReducer(resumeReducer, DEFAULT_RESUME);
  const [isLoaded, setIsLoaded] = React.useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ResumeData;
        // Merge with defaults to handle any new fields added over time
        dispatch({
          type: "SET_ALL",
          payload: {
            ...DEFAULT_RESUME,
            ...parsed,
            personalInfo: { ...DEFAULT_RESUME.personalInfo, ...parsed.personalInfo },
            theme: { ...DEFAULT_RESUME.theme, ...parsed.theme },
            sectionOrder: parsed.sectionOrder || DEFAULT_RESUME.sectionOrder,
          },
        });
      }
    } catch {
      // Ignore corrupted storage
    }
    setIsLoaded(true);
  }, []);

  // Auto-save to localStorage on every change (debounced)
  const saveTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const saveToStorage = useCallback((data: ResumeData) => {
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {
        // Storage full — silently ignore
      }
    }, 300);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveToStorage(resume);
    }
  }, [resume, isLoaded, saveToStorage]);

  return (
    <ResumeContext.Provider value={{ resume, dispatch, isLoaded }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used within a ResumeProvider");
  }
  return context;
}
