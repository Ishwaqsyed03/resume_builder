"use client";

import React, { useMemo } from "react";
import { CheckCircle, AlertCircle } from "lucide-react";
import { useResume } from "@/context/ResumeContext";
import { calculateATSScore } from "@/lib/atsScore";

export default function ATSScore() {
  const { resume } = useResume();
  const result = useMemo(() => calculateATSScore(resume), [resume]);

  const circumference = 2 * Math.PI * 35;
  const offset = circumference - (result.score / 100) * circumference;

  const scoreColor =
    result.score >= 80
      ? "var(--color-success)"
      : result.score >= 50
      ? "var(--color-warning)"
      : "var(--color-error)";

  return (
    <div className="card" style={{ padding: 20 }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginBottom: 16,
      }}>
        {/* Score Ring */}
        <div className="score-ring">
          <svg viewBox="0 0 80 80">
            <circle className="bg" cx="40" cy="40" r="35" />
            <circle
              className="progress"
              cx="40"
              cy="40"
              r="35"
              stroke={scoreColor}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="value" style={{ color: scoreColor }}>
            {result.score}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>ATS Score</h3>
          <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
            {result.score >= 80
              ? "Excellent! Your resume is well-optimized."
              : result.score >= 50
              ? "Good, but there's room to improve."
              : "Needs work. Follow the suggestions below."}
          </p>
        </div>
      </div>

      {/* Checklist */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {result.checks.map((check, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              fontSize: 12,
              padding: "6px 0",
            }}
          >
            {check.passed ? (
              <CheckCircle size={15} style={{ color: "var(--color-success)", flexShrink: 0, marginTop: 1 }} />
            ) : (
              <AlertCircle size={15} style={{ color: "var(--color-warning)", flexShrink: 0, marginTop: 1 }} />
            )}
            <div>
              <span style={{
                fontWeight: 500,
                color: check.passed ? "var(--color-text)" : "var(--color-text-secondary)",
              }}>
                {check.label}
              </span>
              {!check.passed && check.suggestion && (
                <p style={{ color: "var(--color-text-muted)", marginTop: 2, fontSize: 11 }}>
                  {check.suggestion}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
