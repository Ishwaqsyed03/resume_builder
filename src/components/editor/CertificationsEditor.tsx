"use client";

import React, { useState } from "react";
import { Plus, Trash2, ChevronDown } from "lucide-react";
import { useResume } from "@/context/ResumeContext";
import { generateId, type CertificationItem } from "@/types/resume";

export default function CertificationsEditor() {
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

  const addCertification = () => {
    const newItem: CertificationItem = {
      id: generateId(),
      name: "",
      issuer: "",
      date: "",
      link: "",
    };
    dispatch({ type: "ADD_CERTIFICATION", payload: newItem });
    setOpenIds((prev) => new Set(prev).add(newItem.id));
  };

  const update = (id: string, data: Partial<CertificationItem>) => {
    dispatch({ type: "UPDATE_CERTIFICATION", payload: { id, data } });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {resume.certifications.map((cert) => {
        const isOpen = openIds.has(cert.id);
        return (
          <div key={cert.id} className="card" style={{ padding: 0, overflow: "hidden", animation: "fadeIn 0.3s ease-out" }}>
            <div
              onClick={() => toggle(cert.id)}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", cursor: "pointer", transition: "background var(--transition-fast)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-surface-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{cert.name || "Untitled Certification"}</p>
                <p style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
                  {cert.issuer || "Issuer"} {cert.date && `• ${cert.date}`}
                </p>
              </div>
              <button className="btn btn-danger btn-sm" onClick={(e) => { e.stopPropagation(); dispatch({ type: "REMOVE_CERTIFICATION", payload: cert.id }); }}>
                <Trash2 size={14} />
              </button>
              <ChevronDown size={16} style={{ color: "var(--color-text-muted)", transition: "transform var(--transition-fast)", transform: isOpen ? "rotate(180deg)" : "rotate(0)" }} />
            </div>

            {isOpen && (
              <div style={{ padding: "0 16px 16px", borderTop: "1px solid var(--color-border-light)", animation: "fadeIn 0.2s ease-out" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginTop: 14 }}>
                  <div>
                    <label className="label">Certification Name *</label>
                    <input className="input" value={cert.name} onChange={(e) => update(cert.id, { name: e.target.value })} placeholder="AWS Solutions Architect" />
                  </div>
                  <div>
                    <label className="label">Issuing Organization</label>
                    <input className="input" value={cert.issuer} onChange={(e) => update(cert.id, { issuer: e.target.value })} placeholder="Amazon Web Services" />
                  </div>
                  <div>
                    <label className="label">Date</label>
                    <input className="input" value={cert.date} onChange={(e) => update(cert.id, { date: e.target.value })} placeholder="Mar 2023" />
                  </div>
                  <div>
                    <label className="label">Credential Link</label>
                    <input className="input" value={cert.link} onChange={(e) => update(cert.id, { link: e.target.value })} placeholder="https://credential.link/verify" />
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button className="btn btn-secondary" onClick={addCertification} style={{ alignSelf: "flex-start" }}>
        <Plus size={16} /> Add Certification
      </button>
    </div>
  );
}
