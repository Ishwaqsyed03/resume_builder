"use client";

import React, { useState } from "react";
import { Plus, Trash2, ChevronDown, GripVertical } from "lucide-react";
import { useResume } from "@/context/ResumeContext";
import { generateId, type EducationItem } from "@/types/resume";

export default function EducationEditor() {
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

  const addEducation = () => {
    const newItem: EducationItem = {
      id: generateId(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
    };
    dispatch({ type: "ADD_EDUCATION", payload: newItem });
    setOpenIds((prev) => new Set(prev).add(newItem.id));
  };

  const update = (id: string, data: Partial<EducationItem>) => {
    dispatch({ type: "UPDATE_EDUCATION", payload: { id, data } });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {resume.education.map((edu) => {
        const isOpen = openIds.has(edu.id);
        return (
          <div
            key={edu.id}
            className="card"
            style={{ padding: 0, overflow: "hidden", animation: "fadeIn 0.3s ease-out" }}
          >
            <div
              onClick={() => toggle(edu.id)}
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
                <p style={{ fontSize: 14, fontWeight: 600 }}>{edu.degree || "Degree"}{edu.field ? ` in ${edu.field}` : ""}</p>
                <p style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
                  {edu.institution || "Institution"} {edu.startDate && `• ${edu.startDate} – ${edu.endDate || "Present"}`}
                </p>
              </div>
              <button
                className="btn btn-danger btn-sm"
                onClick={(e) => { e.stopPropagation(); dispatch({ type: "REMOVE_EDUCATION", payload: edu.id }); }}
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

            {isOpen && (
              <div style={{ padding: "0 16px 16px", borderTop: "1px solid var(--color-border-light)", animation: "fadeIn 0.2s ease-out" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginTop: 14 }}>
                  <div>
                    <label className="label">Institution *</label>
                    <input className="input" value={edu.institution} onChange={(e) => update(edu.id, { institution: e.target.value })} placeholder="MIT" />
                  </div>
                  <div>
                    <label className="label">Degree *</label>
                    <input className="input" value={edu.degree} onChange={(e) => update(edu.id, { degree: e.target.value })} placeholder="Bachelor of Science" />
                  </div>
                  <div>
                    <label className="label">Field of Study</label>
                    <input className="input" value={edu.field} onChange={(e) => update(edu.id, { field: e.target.value })} placeholder="Computer Science" />
                  </div>
                  <div>
                    <label className="label">Start Date</label>
                    <input className="input" value={edu.startDate} onChange={(e) => update(edu.id, { startDate: e.target.value })} placeholder="Aug 2018" />
                  </div>
                  <div>
                    <label className="label">End Date</label>
                    <input className="input" value={edu.endDate} onChange={(e) => update(edu.id, { endDate: e.target.value })} placeholder="May 2022" />
                  </div>
                  <div>
                    <label className="label">GPA (optional)</label>
                    <input className="input" value={edu.gpa} onChange={(e) => update(edu.id, { gpa: e.target.value })} placeholder="3.8/4.0" />
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button className="btn btn-secondary" onClick={addEducation} style={{ alignSelf: "flex-start" }}>
        <Plus size={16} /> Add Education
      </button>
    </div>
  );
}
