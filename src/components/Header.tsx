"use client";

import React, { useState, useEffect } from "react";
import { FileText, Moon, Sun, Download, RotateCcw } from "lucide-react";
import { useResume } from "@/context/ResumeContext";

interface HeaderProps {
  onExport?: () => void;
  showBuilder?: boolean;
}

export default function Header({ onExport, showBuilder }: HeaderProps) {
  const [dark, setDark] = useState(false);
  const { dispatch } = useResume();

  useEffect(() => {
    const saved = localStorage.getItem("resumeforge_theme");
    if (saved === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("resumeforge_theme", next ? "dark" : "light");
      return next;
    });
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset? All data will be lost.")) {
      dispatch({ type: "RESET" });
    }
  };

  return (
    <header className="glass" style={{
      position: "sticky",
      top: 0,
      zIndex: 50,
      borderBottom: "1px solid var(--color-border)",
    }}>
      <div style={{
        maxWidth: 1400,
        margin: "0 auto",
        padding: "0 24px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: "var(--radius-md)",
            background: "var(--gradient-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "var(--shadow-glow)",
          }}>
            <FileText size={20} color="white" />
          </div>
          <div>
            <h1 style={{
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}>
              <span className="hero-gradient-text">ResumeForge</span>
            </h1>
            <p style={{
              fontSize: 10,
              color: "var(--color-text-muted)",
              fontWeight: 500,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}>
              Free Resume Builder
            </p>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {showBuilder && (
            <>
              <button
                className="btn btn-ghost btn-sm"
                onClick={handleReset}
                title="Reset all data"
              >
                <RotateCcw size={15} />
                <span className="hide-mobile">Reset</span>
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={onExport}
                title="Download PDF"
              >
                <Download size={15} />
                <span className="hide-mobile">Export PDF</span>
              </button>
            </>
          )}

          <button
            className="btn btn-ghost btn-sm"
            onClick={toggleTheme}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
            style={{ fontSize: 12 }}
          >
            Built for Digital Heroes
          </a>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          .hide-mobile {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
