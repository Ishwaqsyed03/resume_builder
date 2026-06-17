"use client";

import React from "react";
import { type ResumeData } from "@/types/resume";

interface TemplateProps {
  data: ResumeData;
}

export default function ModernTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications, sectionOrder, theme } = data;
  const accent = theme.accentColor;
  const font = theme.fontFamily;

  const renderSection = (key: string) => {
    switch (key) {
      case "summary":
        if (!summary.trim()) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, borderBottom: `2px solid ${accent}20`, paddingBottom: 4 }}>
              Summary
            </h2>
            <p style={{ fontSize: 9.5, lineHeight: 1.5, color: "#374151" }}>{summary}</p>
          </div>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, borderBottom: `2px solid ${accent}20`, paddingBottom: 4 }}>
              Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>{exp.role}</h3>
                  <span style={{ fontSize: 8.5, color: "#6b7280" }}>{exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ""}</span>
                </div>
                <p style={{ fontSize: 9.5, color: accent, fontWeight: 600, marginBottom: 3 }}>
                  {exp.company}{exp.location ? ` • ${exp.location}` : ""}
                </p>
                {exp.bullets.filter((b) => b.trim()).length > 0 && (
                  <ul style={{ margin: 0, paddingLeft: 14, listStyleType: "disc" }}>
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
            <h2 style={{ fontSize: 13, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, borderBottom: `2px solid ${accent}20`, paddingBottom: 4 }}>
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>
                    {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                  </h3>
                  <span style={{ fontSize: 8.5, color: "#6b7280" }}>{edu.startDate}{edu.endDate ? ` – ${edu.endDate}` : ""}</span>
                </div>
                <p style={{ fontSize: 9.5, color: "#4b5563" }}>
                  {edu.institution}{edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
                </p>
              </div>
            ))}
          </div>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, borderBottom: `2px solid ${accent}20`, paddingBottom: 4 }}>
              Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>{proj.name}</h3>
                  {proj.link && <span style={{ fontSize: 8, color: accent }}>🔗 {proj.link}</span>}
                </div>
                {proj.description && <p style={{ fontSize: 9, color: "#374151", lineHeight: 1.5 }}>{proj.description}</p>}
                {proj.techStack.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginTop: 3 }}>
                    {proj.techStack.map((tech) => (
                      <span key={tech} style={{ fontSize: 7.5, padding: "1px 5px", background: `${accent}15`, color: accent, borderRadius: 3, fontWeight: 500 }}>{tech}</span>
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
            <h2 style={{ fontSize: 13, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, borderBottom: `2px solid ${accent}20`, paddingBottom: 4 }}>
              Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: 4, display: "flex", justifyContent: "space-between" }}>
                <div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: "#111827" }}>{cert.name}</span>
                  {cert.issuer && <span style={{ fontSize: 9, color: "#6b7280" }}> — {cert.issuer}</span>}
                </div>
                {cert.date && <span style={{ fontSize: 8.5, color: "#6b7280" }}>{cert.date}</span>}
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  // Split: skills go in sidebar, rest in main
  const sidebarSections = ["skills"];
  const mainSections = sectionOrder.filter((s) => !sidebarSections.includes(s));

  return (
    <div
      className="resume-page"
      id="resume-content"
      style={{ fontFamily: `'${font}', sans-serif`, display: "flex" }}
    >
      {/* Sidebar */}
      <div style={{
        width: "32%",
        background: `linear-gradient(180deg, ${accent}12 0%, ${accent}05 100%)`,
        padding: "28px 18px",
        borderRight: `3px solid ${accent}20`,
      }}>
        {/* Name & Title */}
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: "#111827", lineHeight: 1.1, marginBottom: 4 }}>
            {personalInfo.name || "Your Name"}
          </h1>
          {personalInfo.title && (
            <p style={{ fontSize: 10, color: accent, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {personalInfo.title}
            </p>
          )}
        </div>

        {/* Contact */}
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: 10, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Contact</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 8.5, color: "#374151" }}>
            {personalInfo.email && <span>✉ {personalInfo.email}</span>}
            {personalInfo.phone && <span>☎ {personalInfo.phone}</span>}
            {personalInfo.location && <span>📍 {personalInfo.location}</span>}
            {personalInfo.website && <span>🌐 {personalInfo.website}</span>}
            {personalInfo.linkedin && <span>in {personalInfo.linkedin}</span>}
            {personalInfo.github && <span>⌨ {personalInfo.github}</span>}
          </div>
        </div>

        {/* Skills in sidebar */}
        {skills.length > 0 && (
          <div>
            <h2 style={{ fontSize: 10, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Skills</h2>
            {skills.map((cat) => (
              <div key={cat.id} style={{ marginBottom: 10 }}>
                {cat.category && <p style={{ fontSize: 9, fontWeight: 700, color: "#111827", marginBottom: 3 }}>{cat.category}</p>}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                  {cat.skills.map((skill) => (
                    <span key={skill} style={{
                      fontSize: 7.5,
                      padding: "2px 6px",
                      background: `${accent}18`,
                      color: "#374151",
                      borderRadius: 3,
                      fontWeight: 500,
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "28px 24px" }}>
        {mainSections.map(renderSection)}
      </div>
    </div>
  );
}
