"use client";

import React from "react";
import { useResume } from "@/context/ResumeContext";

export default function SummaryEditor() {
  const { resume, dispatch } = useResume();
  const charCount = resume.summary.length;
  const ideal = charCount >= 150 && charCount <= 500;

  return (
    <div>
      <label className="label" htmlFor="summary-textarea">
        Professional Summary
      </label>
      <textarea
        id="summary-textarea"
        className="input textarea"
        value={resume.summary}
        onChange={(e) => dispatch({ type: "UPDATE_SUMMARY", payload: e.target.value })}
        placeholder="Driven software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and shipping products that make a difference..."
        rows={4}
        style={{ minHeight: 100 }}
      />
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 6,
        fontSize: 12,
      }}>
        <span style={{
          color: ideal ? "var(--color-success)" : charCount > 0 ? "var(--color-warning)" : "var(--color-text-muted)",
        }}>
          {charCount > 0 ? (ideal ? "✓ Good length" : charCount < 150 ? "↑ Add more detail" : "↓ Consider shortening") : "Recommended: 150-500 characters"}
        </span>
        <span style={{ color: "var(--color-text-muted)" }}>
          {charCount} characters
        </span>
      </div>
    </div>
  );
}
