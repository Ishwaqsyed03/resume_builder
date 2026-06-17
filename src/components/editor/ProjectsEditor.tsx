"use client";

import React, { useState } from "react";
import { Plus, Trash2, ChevronDown, X } from "lucide-react";
import { useResume } from "@/context/ResumeContext";
import { generateId, type ProjectItem } from "@/types/resume";

export default function ProjectsEditor() {
  const { resume, dispatch } = useResume();
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [techInput, setTechInput] = useState<Record<string, string>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const addProject = () => {
    const newItem: ProjectItem = {
      id: generateId(),
      name: "",
      description: "",
      techStack: [],
      link: "",
    };
    dispatch({ type: "ADD_PROJECT", payload: newItem });
    setOpenIds((prev) => new Set(prev).add(newItem.id));
  };

  const update = (id: string, data: Partial<ProjectItem>) => {
    dispatch({ type: "UPDATE_PROJECT", payload: { id, data } });
  };

  const addTech = (projId: string) => {
    const value = (techInput[projId] || "").trim();
    if (!value) return;
    const proj = resume.projects.find((p) => p.id === projId);
    if (!proj || proj.techStack.includes(value)) return;
    update(projId, { techStack: [...proj.techStack, value] });
    setTechInput((prev) => ({ ...prev, [projId]: "" }));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {resume.projects.map((proj) => {
        const isOpen = openIds.has(proj.id);
        return (
          <div key={proj.id} className="card" style={{ padding: 0, overflow: "hidden", animation: "fadeIn 0.3s ease-out" }}>
            <div
              onClick={() => toggle(proj.id)}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", cursor: "pointer", transition: "background var(--transition-fast)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-surface-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{proj.name || "Untitled Project"}</p>
                <p style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
                  {proj.techStack.length > 0 ? proj.techStack.join(", ") : "No tech stack specified"}
                </p>
              </div>
              <button className="btn btn-danger btn-sm" onClick={(e) => { e.stopPropagation(); dispatch({ type: "REMOVE_PROJECT", payload: proj.id }); }}>
                <Trash2 size={14} />
              </button>
              <ChevronDown size={16} style={{ color: "var(--color-text-muted)", transition: "transform var(--transition-fast)", transform: isOpen ? "rotate(180deg)" : "rotate(0)" }} />
            </div>

            {isOpen && (
              <div style={{ padding: "0 16px 16px", borderTop: "1px solid var(--color-border-light)", animation: "fadeIn 0.2s ease-out" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginTop: 14 }}>
                  <div>
                    <label className="label">Project Name *</label>
                    <input className="input" value={proj.name} onChange={(e) => update(proj.id, { name: e.target.value })} placeholder="E-commerce Platform" />
                  </div>
                  <div>
                    <label className="label">Live Link</label>
                    <input className="input" value={proj.link} onChange={(e) => update(proj.id, { link: e.target.value })} placeholder="https://myproject.com" />
                  </div>
                </div>

                <div style={{ marginTop: 12 }}>
                  <label className="label">Description</label>
                  <textarea
                    className="input textarea"
                    value={proj.description}
                    onChange={(e) => update(proj.id, { description: e.target.value })}
                    placeholder="Built a full-stack e-commerce platform with real-time inventory management..."
                    rows={3}
                  />
                </div>

                <div style={{ marginTop: 12 }}>
                  <label className="label">Tech Stack</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                    {proj.techStack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                        <button onClick={() => update(proj.id, { techStack: proj.techStack.filter((t) => t !== tech) })}>
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      className="input"
                      value={techInput[proj.id] || ""}
                      onChange={(e) => setTechInput((prev) => ({ ...prev, [proj.id]: e.target.value }))}
                      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTech(proj.id); } }}
                      placeholder="Type technology and press Enter"
                      style={{ flex: 1, fontSize: 13 }}
                    />
                    <button className="btn btn-ghost btn-sm" onClick={() => addTech(proj.id)} style={{ color: "var(--color-primary)" }}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button className="btn btn-secondary" onClick={addProject} style={{ alignSelf: "flex-start" }}>
        <Plus size={16} /> Add Project
      </button>
    </div>
  );
}
