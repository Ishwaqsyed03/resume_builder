"use client";

import React from "react";
import { User, Mail, Phone, MapPin, Globe, Link2, GitBranch } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useResume } from "@/context/ResumeContext";

interface Field {
  key: string;
  label: string;
  icon: LucideIcon;
  placeholder: string;
  type?: string;
  required?: boolean;
}

const fields: Field[] = [
  { key: "name", label: "Full Name", icon: User, placeholder: "John Doe", required: true },
  { key: "title", label: "Professional Title", icon: User, placeholder: "Senior Software Engineer" },
  { key: "email", label: "Email", icon: Mail, placeholder: "john@example.com", type: "email", required: true },
  { key: "phone", label: "Phone", icon: Phone, placeholder: "+1 (555) 123-4567", type: "tel" },
  { key: "location", label: "Location", icon: MapPin, placeholder: "San Francisco, CA" },
  { key: "website", label: "Website", icon: Globe, placeholder: "https://johndoe.dev" },
  { key: "linkedin", label: "LinkedIn", icon: Link2, placeholder: "linkedin.com/in/johndoe" },
  { key: "github", label: "GitHub", icon: GitBranch, placeholder: "github.com/johndoe" },
];

export default function PersonalInfoEditor() {
  const { resume, dispatch } = useResume();

  const handleChange = (key: string, value: string) => {
    dispatch({
      type: "UPDATE_PERSONAL_INFO",
      payload: { [key]: value },
    });
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
      {fields.map(({ key, label, icon: Icon, placeholder, type, required }) => (
        <div key={key} style={{ position: "relative" }}>
          <label className="label" htmlFor={`personal-${key}`}>
            {label} {required && <span style={{ color: "var(--color-error)" }}>*</span>}
          </label>
          <div style={{ position: "relative" }}>
            <Icon
              size={15}
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--color-text-muted)",
                pointerEvents: "none",
              }}
            />
            <input
              id={`personal-${key}`}
              className="input"
              type={type || "text"}
              value={resume.personalInfo[key as keyof typeof resume.personalInfo]}
              onChange={(e) => handleChange(key, e.target.value)}
              placeholder={placeholder}
              style={{ paddingLeft: 36 }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
