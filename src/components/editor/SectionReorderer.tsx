"use client";

import React, { useState, useRef } from "react";
import { GripVertical } from "lucide-react";
import { useResume } from "@/context/ResumeContext";
import { SECTION_META } from "@/types/resume";

export default function SectionReorderer() {
  const { resume, dispatch } = useResume();
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);
  const dragStartIdx = useRef<number | null>(null);

  const handleDragStart = (idx: number) => {
    setDraggedIdx(idx);
    dragStartIdx.current = idx;
  };

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    setOverIdx(idx);
  };

  const handleDrop = (idx: number) => {
    if (dragStartIdx.current === null || dragStartIdx.current === idx) {
      setDraggedIdx(null);
      setOverIdx(null);
      return;
    }

    const newOrder = [...resume.sectionOrder];
    const [removed] = newOrder.splice(dragStartIdx.current, 1);
    newOrder.splice(idx, 0, removed);
    dispatch({ type: "REORDER_SECTIONS", payload: newOrder });

    setDraggedIdx(null);
    setOverIdx(null);
    dragStartIdx.current = null;
  };

  const handleDragEnd = () => {
    setDraggedIdx(null);
    setOverIdx(null);
    dragStartIdx.current = null;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <p style={{
        fontSize: 12,
        color: "var(--color-text-muted)",
        marginBottom: 8,
      }}>
        Drag to reorder resume sections
      </p>
      {resume.sectionOrder.map((sectionKey, idx) => {
        const meta = SECTION_META[sectionKey];
        if (!meta) return null;

        const isDragging = draggedIdx === idx;
        const isOver = overIdx === idx && draggedIdx !== idx;

        return (
          <div
            key={sectionKey}
            draggable
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDrop={() => handleDrop(idx)}
            onDragEnd={handleDragEnd}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 14px",
              borderRadius: "var(--radius-md)",
              border: `1px solid ${isOver ? "var(--color-primary)" : "var(--color-border)"}`,
              background: isOver
                ? "rgba(99, 102, 241, 0.04)"
                : isDragging
                ? "var(--color-surface-hover)"
                : "var(--color-surface)",
              opacity: isDragging ? 0.5 : 1,
              cursor: "grab",
              transition: "all var(--transition-fast)",
              transform: isDragging ? "scale(0.98)" : "scale(1)",
            }}
          >
            <GripVertical size={16} style={{ color: "var(--color-text-muted)" }} />
            <span style={{
              fontSize: 14,
              fontWeight: 500,
              color: "var(--color-text)",
            }}>
              {meta.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
