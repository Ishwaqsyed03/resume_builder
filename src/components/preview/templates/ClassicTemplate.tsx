"use client";

import React from "react";
import { type ResumeData } from "@/types/resume";

interface TemplateProps {
  data: ResumeData;
}

export default function ClassicTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications, sectionOrder, theme } = data;
  const accent = theme.accentColor;
  const font = theme.fontFamily;

  const renderSection = (key: string) => {
    switch (key) {
      case "summary":
        if (!summary.trim()) return null;
        return (
          <div key={key} style={{ marginBottom: 14 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: "#111827", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1.5px solid ${accent}`, paddingBottom: 3, marginBottom: 6 }}>
              Professional Summary
            </h2>
            <p style={{ fontSize: 9.5, lineHeight: 1.6, color: "#374151" }}>{summary}</p>
          </div>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 14 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: "#111827", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1.5px solid ${accent}`, paddingBottom: 3, marginBottom: 6 }}>
              Professional Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>{exp.role}</h3>
                  <span style={{ fontSize: 9, color: "#6b7280", whiteSpace: "nowrap" }}>
                    {exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ""}
                  </span>
                </div>
                <p style={{ fontSize: 9.5, color: "#4b5563", fontStyle: "italic", marginBottom: 3 }}>
                  {exp.company}{exp.location ? `, ${exp.location}` : ""}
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
          <div key={key} style={{ marginBottom: 14 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: "#111827", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1.5px solid ${accent}`, paddingBottom: 3, marginBottom: 6 }}>
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>
                    {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                  </h3>
                  <span style={{ fontSize: 9, color: "#6b7280" }}>{edu.startDate}{edu.endDate ? ` – ${edu.endDate}` : ""}</span>
                </div>
                <p style={{ fontSize: 9.5, color: "#4b5563" }}>
                  {edu.institution}{edu.gpa ? ` — GPA: ${edu.gpa}` : ""}
                </p>
              </div>
            ))}
          </div>
        );

      case "skills":
        if (skills.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 14 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: "#111827", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1.5px solid ${accent}`, paddingBottom: 3, marginBottom: 6 }}>
              Skills
            </h2>
            {skills.map((cat) => (
              <div key={cat.id} style={{ marginBottom: 4 }}>
                <span style={{ fontSize: 9.5, fontWeight: 700, color: "#111827" }}>{cat.category}: </span>
                <span style={{ fontSize: 9.5, color: "#374151" }}>{cat.skills.join(", ")}</span>
              </div>
            ))}
          </div>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 14 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: "#111827", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1.5px solid ${accent}`, paddingBottom: 3, marginBottom: 6 }}>
              Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: 6 }}>
                <h3 style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>
                  {proj.name}
                  {proj.link && <span style={{ fontWeight: 400, fontSize: 8.5, color: "#6b7280" }}> ({proj.link})</span>}
                </h3>
                {proj.description && <p style={{ fontSize: 9, color: "#374151", lineHeight: 1.5 }}>{proj.description}</p>}
                {proj.techStack.length > 0 && (
                  <p style={{ fontSize: 8.5, color: "#6b7280", marginTop: 2 }}>Technologies: {proj.techStack.join(", ")}</p>
                )}
              </div>
            ))}
          </div>
        );

      case "certifications":
        if (certifications.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 14 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: "#111827", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1.5px solid ${accent}`, paddingBottom: 3, marginBottom: 6 }}>
              Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 9.5 }}>
                  <strong>{cert.name}</strong>{cert.issuer ? ` — ${cert.issuer}` : ""}
                </span>
                {cert.date && <span style={{ fontSize: 8.5, color: "#6b7280" }}>{cert.date}</span>}
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="resume-page" id="resume-content" style={{ fontFamily: `'${font}', serif`, padding: "32px 36px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#111827", letterSpacing: "0.02em", marginBottom: 4 }}>
          {personalInfo.name || "Your Name"}
        </h1>
        {personalInfo.title && (
          <p style={{ fontSize: 11, color: "#4b5563", fontWeight: 500, marginBottom: 8 }}>{personalInfo.title}</p>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, fontSize: 8.5, color: "#6b7280" }}>
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.website && <span>• {personalInfo.website}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
          {personalInfo.github && <span>• {personalInfo.github}</span>}
        </div>
      </div>

      <hr style={{ border: "none", borderTop: `2px solid ${accent}`, marginBottom: 16 }} />

      {/* Sections */}
      {sectionOrder.map(renderSection)}
    </div>
  );
}
