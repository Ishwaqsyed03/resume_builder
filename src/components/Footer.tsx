"use client";

import React from "react";
import { Heart, Shield, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--color-border)",
      background: "var(--color-surface)",
      padding: "32px 24px",
      marginTop: "auto",
    }}>
      <div style={{
        maxWidth: 1400,
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
      }}>
        {/* Creator Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <p style={{
            fontSize: 14,
            fontWeight: 600,
            color: "var(--color-text)",
          }}>
            Built by <span style={{ color: "var(--color-primary)" }}>Ishwaq Syed</span>
          </p>
          <a
            href="mailto:ishwaqsyed16@gmail.com"
            style={{
              fontSize: 13,
              color: "var(--color-text-secondary)",
              textDecoration: "none",
              transition: "color var(--transition-fast)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-secondary)")}
          >
            ishwaqsyed16@gmail.com
          </a>
        </div>

        {/* Privacy Badge */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 12,
          color: "var(--color-text-muted)",
        }}>
          <Shield size={14} />
          <span>100% client-side. Your data never leaves your browser.</span>
        </div>

        {/* Digital Heroes Link */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-primary)",
              textDecoration: "none",
              transition: "all var(--transition-fast)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <Heart size={14} fill="currentColor" />
            Built for Digital Heroes
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      <div style={{
        maxWidth: 1400,
        margin: "16px auto 0",
        paddingTop: 16,
        borderTop: "1px solid var(--color-border-light)",
        textAlign: "center",
        fontSize: 11,
        color: "var(--color-text-muted)",
      }}>
        © {new Date().getFullYear()} ResumeForge — Free, Open Source Resume Builder. No sign-up required.
      </div>
    </footer>
  );
}
