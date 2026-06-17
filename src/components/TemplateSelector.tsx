"use client";

import React from "react";
import { useResume } from "@/context/ResumeContext";
import { type TemplateType } from "@/types/resume";

const TEMPLATES: { id: TemplateType; name: string; description: string }[] = [
  { id: "modern", name: "Modern", description: "Clean sidebar layout with accent colors" },
  { id: "classic", name: "Classic", description: "Traditional single-column, ATS-optimized" },
  { id: "creative", name: "Creative", description: "Bold header with modern typography" },
];

const ACCENT_COLORS = [
  "#6366f1", "#8b5cf6", "#06b6d4", "#10b981",
  "#f59e0b", "#ef4444", "#ec4899", "#3b82f6",
  "#14b8a6", "#f97316", "#64748b", "#1e293b",
];

const FONTS = [
  { value: "Inter", label: "Inter (Modern)" },
  { value: "Merriweather", label: "Merriweather (Serif)" },
  { value: "Georgia", label: "Georgia (Classic)" },
];

export default function TemplateSelector() {
  const { resume, dispatch } = useResume();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Template Selection */}
      <div>
        <label className="label" style={{ marginBottom: 10 }}>Template Style</label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              className={`template-card ${resume.theme.template === t.id ? "active" : ""}`}
              onClick={() => dispatch({ type: "UPDATE_THEME", payload: { template: t.id } })}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                background: "var(--color-surface)",
              }}
            >
              {/* Mini preview */}
              <div style={{
                width: "100%",
                aspectRatio: "210/297",
                background: "white",
                borderRadius: 4,
                overflow: "hidden",
                border: "1px solid var(--color-border-light)",
                position: "relative",
              }}>
                {t.id === "modern" && (
                  <>
                    <div style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: "30%",
                      background: resume.theme.accentColor,
                      opacity: 0.15,
                    }} />
                    <div style={{ padding: 6 }}>
                      <div style={{ width: "60%", height: 4, background: "#ddd", borderRadius: 2, marginBottom: 3 }} />
                      <div style={{ width: "40%", height: 2, background: "#eee", borderRadius: 2, marginBottom: 6 }} />
                      <div style={{ width: "80%", height: 2, background: "#eee", borderRadius: 2, marginBottom: 2 }} />
                      <div style={{ width: "70%", height: 2, background: "#eee", borderRadius: 2, marginBottom: 2 }} />
                      <div style={{ width: "90%", height: 2, background: "#eee", borderRadius: 2 }} />
                    </div>
                  </>
                )}
                {t.id === "classic" && (
                  <div style={{ padding: 6, textAlign: "center" }}>
                    <div style={{ width: "50%", height: 4, background: "#ddd", borderRadius: 2, margin: "0 auto 3px" }} />
                    <div style={{ width: "70%", height: 2, background: "#eee", borderRadius: 2, margin: "0 auto 6px" }} />
                    <div style={{ width: "100%", height: 1, background: resume.theme.accentColor, opacity: 0.3, marginBottom: 4 }} />
                    <div style={{ width: "80%", height: 2, background: "#eee", borderRadius: 2, marginBottom: 2 }} />
                    <div style={{ width: "90%", height: 2, background: "#eee", borderRadius: 2, marginBottom: 2 }} />
                    <div style={{ width: "60%", height: 2, background: "#eee", borderRadius: 2 }} />
                  </div>
                )}
                {t.id === "creative" && (
                  <>
                    <div style={{
                      width: "100%",
                      height: "25%",
                      background: `linear-gradient(135deg, ${resume.theme.accentColor}, ${resume.theme.accentColor}99)`,
                    }} />
                    <div style={{ padding: 6 }}>
                      <div style={{ width: "60%", height: 3, background: "#ddd", borderRadius: 2, marginBottom: 4 }} />
                      <div style={{ width: "80%", height: 2, background: "#eee", borderRadius: 2, marginBottom: 2 }} />
                      <div style={{ width: "70%", height: 2, background: "#eee", borderRadius: 2 }} />
                    </div>
                  </>
                )}
              </div>
              <span style={{
                fontSize: 12,
                fontWeight: 600,
                color: resume.theme.template === t.id ? "var(--color-primary)" : "var(--color-text)",
              }}>
                {t.name}
              </span>
              <span style={{ fontSize: 10, color: "var(--color-text-muted)", textAlign: "center" }}>
                {t.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Accent Color */}
      <div>
        <label className="label" style={{ marginBottom: 10 }}>Accent Color</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {ACCENT_COLORS.map((color) => (
            <button
              key={color}
              className={`color-swatch ${resume.theme.accentColor === color ? "active" : ""}`}
              style={{ backgroundColor: color }}
              onClick={() => dispatch({ type: "UPDATE_THEME", payload: { accentColor: color } })}
              title={color}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
      </div>

      {/* Font */}
      <div>
        <label className="label" htmlFor="font-selector">Font Family</label>
        <select
          id="font-selector"
          className="input"
          value={resume.theme.fontFamily}
          onChange={(e) => dispatch({ type: "UPDATE_THEME", payload: { fontFamily: e.target.value } })}
          style={{ cursor: "pointer" }}
        >
          {FONTS.map((f) => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
