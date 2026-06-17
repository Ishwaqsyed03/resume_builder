"use client";

import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { useResume } from "@/context/ResumeContext";
import { generateId, type SkillCategory } from "@/types/resume";

export default function SkillsEditor() {
  const { resume, dispatch } = useResume();
  const [inputValues, setInputValues] = useState<Record<string, string>>({});

  const addCategory = () => {
    const newCat: SkillCategory = {
      id: generateId(),
      category: "",
      skills: [],
    };
    dispatch({ type: "ADD_SKILL_CATEGORY", payload: newCat });
  };

  const updateCategory = (id: string, data: Partial<SkillCategory>) => {
    dispatch({ type: "UPDATE_SKILL_CATEGORY", payload: { id, data } });
  };

  const addSkill = (catId: string) => {
    const value = (inputValues[catId] || "").trim();
    if (!value) return;
    const cat = resume.skills.find((s) => s.id === catId);
    if (!cat) return;
    if (cat.skills.includes(value)) return;
    updateCategory(catId, { skills: [...cat.skills, value] });
    setInputValues((prev) => ({ ...prev, [catId]: "" }));
  };

  const removeSkill = (catId: string, skill: string) => {
    const cat = resume.skills.find((s) => s.id === catId);
    if (!cat) return;
    updateCategory(catId, { skills: cat.skills.filter((s) => s !== skill) });
  };

  const handleKeyDown = (catId: string, e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill(catId);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {resume.skills.map((cat) => (
        <div
          key={cat.id}
          className="card"
          style={{ animation: "fadeIn 0.3s ease-out" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <input
              className="input"
              value={cat.category}
              onChange={(e) => updateCategory(cat.id, { category: e.target.value })}
              placeholder="Category name (e.g. Programming Languages)"
              style={{ fontWeight: 600, flex: 1 }}
            />
            <button
              className="btn btn-danger btn-sm"
              onClick={() => dispatch({ type: "REMOVE_SKILL_CATEGORY", payload: cat.id })}
              title="Remove category"
            >
              <Trash2 size={14} />
            </button>
          </div>

          {/* Skills Tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
            {cat.skills.map((skill) => (
              <span key={skill} className="tag" style={{ animation: "scaleIn 0.2s ease-out" }}>
                {skill}
                <button onClick={() => removeSkill(cat.id, skill)} title={`Remove ${skill}`}>
                  <X size={12} />
                </button>
              </span>
            ))}
            {cat.skills.length === 0 && (
              <span style={{ fontSize: 12, color: "var(--color-text-muted)", fontStyle: "italic" }}>
                No skills added yet. Type below and press Enter.
              </span>
            )}
          </div>

          {/* Add Skill Input */}
          <div style={{ display: "flex", gap: 8 }}>
            <input
              className="input"
              value={inputValues[cat.id] || ""}
              onChange={(e) => setInputValues((prev) => ({ ...prev, [cat.id]: e.target.value }))}
              onKeyDown={(e) => handleKeyDown(cat.id, e)}
              placeholder="Type a skill and press Enter"
              style={{ flex: 1, fontSize: 13 }}
            />
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => addSkill(cat.id)}
              style={{ color: "var(--color-primary)" }}
            >
              <Plus size={14} /> Add
            </button>
          </div>
        </div>
      ))}

      <button className="btn btn-secondary" onClick={addCategory} style={{ alignSelf: "flex-start" }}>
        <Plus size={16} /> Add Skill Category
      </button>
    </div>
  );
}
