"use client";

import React, { useState } from "react";
import { Plus, Trash2, ChevronDown, GripVertical } from "lucide-react";
import { useResume } from "@/context/ResumeContext";
import { generateId, type ExperienceItem } from "@/types/resume";

const ACTION_VERBS = [
  "Developed", "Led", "Implemented", "Designed", "Optimized",
  "Managed", "Delivered", "Architected", "Reduced", "Increased",
  "Automated", "Collaborated", "Mentored", "Launched", "Streamlined",
];

export default function ExperienceEditor() {
  const { resume, dispatch } = useResume();
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: generateId(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      location: "",
      bullets: [""],
    };
    dispatch({ type: "ADD_EXPERIENCE", payload: newItem });
    setOpenIds((prev) => new Set(prev).add(newItem.id));
  };

  const update = (id: string, data: Partial<ExperienceItem>) => {
    dispatch({ type: "UPDATE_EXPERIENCE", payload: { id, data } });
  };

  const updateBullet = (expId: string, bulletIndex: number, value: string) => {
    const exp = resume.experience.find((e) => e.id === expId);
    if (!exp) return;
    const bullets = [...exp.bullets];
    bullets[bulletIndex] = value;
    update(expId, { bullets });
  };

  const addBullet = (expId: string) => {
    const exp = resume.experience.find((e) => e.id === expId);
    if (!exp) return;
    update(expId, { bullets: [...exp.bullets, ""] });
  };

  const removeBullet = (expId: string, bulletIndex: number) => {
    const exp = resume.experience.find((e) => e.id === expId);
    if (!exp || exp.bullets.length <= 1) return;
    update(expId, { bullets: exp.bullets.filter((_, i) => i !== bulletIndex) });
  };

  const suggestVerb = () => {
    return ACTION_VERBS[Math.floor(Math.random() * ACTION_VERBS.length)];
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {resume.experience.map((exp) => {
        const isOpen = openIds.has(exp.id);
        return (
          <div
            key={exp.id}
            className="card"
            style={{
              padding: 0,
              overflow: "hidden",
              animation: "fadeIn 0.3s ease-out",
            }}
          >
            {/* Collapsed Header */}
            <div
              onClick={() => toggle(exp.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 16px",
                cursor: "pointer",
                transition: "background var(--transition-fast)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-surface-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <GripVertical size={14} style={{ color: "var(--color-text-muted)" }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text)" }}>
                  {exp.role || "Untitled Role"}
                </p>
                <p style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
                  {exp.company || "Company"} {exp.startDate && `• ${exp.startDate} – ${exp.endDate || "Present"}`}
                </p>
              </div>
              <button
                className="btn btn-danger btn-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch({ type: "REMOVE_EXPERIENCE", payload: exp.id });
                }}
                title="Remove"
              >
                <Trash2 size={14} />
              </button>
              <ChevronDown
                size={16}
                style={{
                  color: "var(--color-text-muted)",
                  transition: "transform var(--transition-fast)",
                  transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                }}
              />
            </div>

            {/* Expanded Content */}
            {isOpen && (
              <div style={{
                padding: "0 16px 16px",
                borderTop: "1px solid var(--color-border-light)",
                animation: "fadeIn 0.2s ease-out",
              }}>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                  gap: 12,
                  marginTop: 14,
                }}>
                  <div>
                    <label className="label">Job Title *</label>
                    <input
                      className="input"
                      value={exp.role}
                      onChange={(e) => update(exp.id, { role: e.target.value })}
                      placeholder="Senior Software Engineer"
                    />
                  </div>
                  <div>
                    <label className="label">Company *</label>
                    <input
                      className="input"
                      value={exp.company}
                      onChange={(e) => update(exp.id, { company: e.target.value })}
                      placeholder="Google"
                    />
                  </div>
                  <div>
                    <label className="label">Start Date</label>
                    <input
                      className="input"
                      value={exp.startDate}
                      onChange={(e) => update(exp.id, { startDate: e.target.value })}
                      placeholder="Jan 2022"
                    />
                  </div>
                  <div>
                    <label className="label">End Date</label>
                    <input
                      className="input"
                      value={exp.endDate}
                      onChange={(e) => update(exp.id, { endDate: e.target.value })}
                      placeholder="Present"
                    />
                  </div>
                  <div>
                    <label className="label">Location</label>
                    <input
                      className="input"
                      value={exp.location}
                      onChange={(e) => update(exp.id, { location: e.target.value })}
                      placeholder="San Francisco, CA"
                    />
                  </div>
                </div>

                {/* Bullet Points */}
                <div style={{ marginTop: 16 }}>
                  <label className="label">Key Achievements & Responsibilities</label>
                  {exp.bullets.map((bullet, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <span style={{
                        marginTop: 10,
                        fontSize: 18,
                        color: "var(--color-primary)",
                        lineHeight: 1,
                      }}>•</span>
                      <input
                        className="input"
                        value={bullet}
                        onChange={(e) => updateBullet(exp.id, i, e.target.value)}
                        placeholder={`${suggestVerb()} a feature that improved performance by 40%...`}
                        style={{ flex: 1 }}
                      />
                      {exp.bullets.length > 1 && (
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => removeBullet(exp.id, i)}
                          style={{ marginTop: 2 }}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => addBullet(exp.id)}
                    style={{ color: "var(--color-primary)" }}
                  >
                    <Plus size={14} /> Add Bullet Point
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button className="btn btn-secondary" onClick={addExperience} style={{ alignSelf: "flex-start" }}>
        <Plus size={16} /> Add Experience
      </button>
    </div>
  );
}
