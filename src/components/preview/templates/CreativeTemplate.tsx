"use client";

import React from "react";
import { type ResumeData } from "@/types/resume";

interface TemplateProps {
  data: ResumeData;
}

export default function CreativeTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications, sectionOrder, theme } = data;
  const accent = theme.accentColor;
  const font = theme.fontFamily;

  const renderSection = (key: string) => {
    switch (key) {
      case "summary":
        if (!summary.trim()) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 12, fontWeight: 800, color: accent, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 16, height: 2, background: accent, display: "inline-block" }} />
              ABOUT ME
            </h2>
            <p style={{ fontSize: 9.5, lineHeight: 1.6, color: "#374151" }}>{summary}</p>
          </div>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 12, fontWeight: 800, color: accent, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 16, height: 2, background: accent, display: "inline-block" }} />
              EXPERIENCE
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: 10, paddingLeft: 12, borderLeft: `2px solid ${accent}30` }}>
                <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>{exp.role}</h3>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontSize: 9.5, color: accent, fontWeight: 600 }}>{exp.company}{exp.location ? ` • ${exp.location}` : ""}</span>
                  <span style={{ fontSize: 8.5, color: "#9ca3af" }}>{exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ""}</span>
                </div>
                {exp.bullets.filter((b) => b.trim()).length > 0 && (
                  <ul style={{ margin: 0, paddingLeft: 14 }}>
                    {exp.bullets.filter((b) => b.trim()).map((bullet, i) => (
                      <li key={i} style={{ fontSize: 9, color: "#374151", lineHeight: 1.5, marginBottom: 1 }}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        );

      case "education":
        if (education.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 12, fontWeight: 800, color: accent, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 16, height: 2, background: accent, display: "inline-block" }} />
              EDUCATION
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: 6, paddingLeft: 12, borderLeft: `2px solid ${accent}30` }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</h3>
                  <span style={{ fontSize: 8.5, color: "#9ca3af" }}>{edu.startDate}{edu.endDate ? ` – ${edu.endDate}` : ""}</span>
                </div>
                <p style={{ fontSize: 9.5, color: "#4b5563" }}>{edu.institution}{edu.gpa ? ` • GPA: ${edu.gpa}` : ""}</p>
              </div>
            ))}
          </div>
        );

      case "skills":
        if (skills.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 12, fontWeight: 800, color: accent, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 16, height: 2, background: accent, display: "inline-block" }} />
              SKILLS
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {skills.flatMap((cat) =>
                cat.skills.map((skill) => (
                  <span key={`${cat.id}-${skill}`} style={{
                    fontSize: 8,
                    padding: "3px 8px",
                    background: `${accent}12`,
                    color: "#374151",
                    borderRadius: 12,
                    fontWeight: 500,
                    border: `1px solid ${accent}25`,
                  }}>
                    {skill}
                  </span>
                ))
              )}
            </div>
          </div>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 12, fontWeight: 800, color: accent, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 16, height: 2, background: accent, display: "inline-block" }} />
              PROJECTS
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: 8, paddingLeft: 12, borderLeft: `2px solid ${accent}30` }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>{proj.name}</h3>
                  {proj.link && <span style={{ fontSize: 7.5, color: accent }}>↗ {proj.link}</span>}
                </div>
                {proj.description && <p style={{ fontSize: 9, color: "#374151", lineHeight: 1.5 }}>{proj.description}</p>}
                {proj.techStack.length > 0 && (
                  <div style={{ display: "flex", gap: 3, marginTop: 3, flexWrap: "wrap" }}>
                    {proj.techStack.map((tech) => (
                      <span key={tech} style={{ fontSize: 7, padding: "1px 5px", background: accent, color: "white", borderRadius: 3, fontWeight: 600 }}>{tech}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        );

      case "certifications":
        if (certifications.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 12, fontWeight: 800, color: accent, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 16, height: 2, background: accent, display: "inline-block" }} />
              CERTIFICATIONS
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 9.5 }}>
                  <strong>{cert.name}</strong>{cert.issuer ? ` — ${cert.issuer}` : ""}
                </span>
                {cert.date && <span style={{ fontSize: 8.5, color: "#9ca3af" }}>{cert.date}</span>}
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="resume-page" id="resume-content" style={{ fontFamily: `'${font}', sans-serif` }}>
      {/* Bold Header */}
      <div style={{
        background: `linear-gradient(135deg, ${accent}, ${accent}dd)`,
        padding: "30px 32px 24px",
        color: "white",
      }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 4 }}>
          {personalInfo.name || "Your Name"}
        </h1>
        {personalInfo.title && (
          <p style={{ fontSize: 12, fontWeight: 400, opacity: 0.9, marginBottom: 12 }}>{personalInfo.title}</p>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, fontSize: 8.5, opacity: 0.85 }}>
          {personalInfo.email && <span>✉ {personalInfo.email}</span>}
          {personalInfo.phone && <span>☎ {personalInfo.phone}</span>}
          {personalInfo.location && <span>📍 {personalInfo.location}</span>}
          {personalInfo.website && <span>🌐 {personalInfo.website}</span>}
          {personalInfo.linkedin && <span>in {personalInfo.linkedin}</span>}
          {personalInfo.github && <span>⌨ {personalInfo.github}</span>}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "24px 32px" }}>
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
}
