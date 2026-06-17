"use client";

import React, { useState, useCallback, useEffect } from "react";
import {
  FileText,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  User,
  Zap,
  Shield,
  Download,
  Layers,
  Settings2,
  Eye,
  Pencil,
  CheckCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useResume } from "@/context/ResumeContext";
import { SECTION_META } from "@/types/resume";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ATSScore from "@/components/ATSScore";
import TemplateSelector from "@/components/TemplateSelector";

import PersonalInfoEditor from "@/components/editor/PersonalInfoEditor";
import SummaryEditor from "@/components/editor/SummaryEditor";
import ExperienceEditor from "@/components/editor/ExperienceEditor";
import EducationEditor from "@/components/editor/EducationEditor";
import SkillsEditor from "@/components/editor/SkillsEditor";
import ProjectsEditor from "@/components/editor/ProjectsEditor";
import CertificationsEditor from "@/components/editor/CertificationsEditor";
import SectionReorderer from "@/components/editor/SectionReorderer";

import ModernTemplate from "@/components/preview/templates/ModernTemplate";
import ClassicTemplate from "@/components/preview/templates/ClassicTemplate";
import CreativeTemplate from "@/components/preview/templates/CreativeTemplate";

// ── Section accordion ─────────────────────────────────────────────────────────

interface SectionAccordionProps {
  label: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function SectionAccordion({ label, icon, isOpen, onToggle, children }: SectionAccordionProps) {
  return (
    <div style={{ marginBottom: 8 }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "11px 14px",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: isOpen
            ? "var(--radius-md) var(--radius-md) 0 0"
            : "var(--radius-md)",
          cursor: "pointer",
          transition: "background var(--transition-fast)",
          textAlign: "left",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLButtonElement).style.background =
            "var(--color-surface-hover)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLButtonElement).style.background =
            "var(--color-surface)")
        }
      >
        <span
          style={{
            width: 28,
            height: 28,
            borderRadius: "var(--radius-sm)",
            background: "var(--gradient-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            flexShrink: 0,
          }}
        >
          {icon}
        </span>
        <span
          style={{
            flex: 1,
            fontSize: 14,
            fontWeight: 600,
            color: "var(--color-text)",
          }}
        >
          {label}
        </span>
        <span style={{ color: "var(--color-text-muted)" }}>
          {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </span>
      </button>
      {isOpen && (
        <div
          style={{
            padding: 16,
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderTop: "none",
            borderRadius: "0 0 var(--radius-md) var(--radius-md)",
            animation: "fadeIn 0.2s ease",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ── Data maps ─────────────────────────────────────────────────────────────────

const SECTION_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  FileText,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
};

const SECTION_EDITORS: Record<string, React.ComponentType> = {
  summary: SummaryEditor,
  experience: ExperienceEditor,
  education: EducationEditor,
  skills: SkillsEditor,
  projects: ProjectsEditor,
  certifications: CertificationsEditor,
};

const FEATURES = [
  {
    icon: Zap,
    title: "Live Preview",
    desc: "See your resume update in real-time as you type",
  },
  {
    icon: CheckCircle,
    title: "ATS Scoring",
    desc: "9-criteria ATS optimization score with actionable suggestions",
  },
  {
    icon: Layers,
    title: "3 Templates",
    desc: "Modern, Classic, and Creative professional layouts",
  },
  {
    icon: Download,
    title: "Free PDF Export",
    desc: "Download a polished, print-ready PDF — always free",
  },
  {
    icon: Shield,
    title: "Privacy-First",
    desc: "100% client-side — your data never leaves your browser",
  },
  {
    icon: User,
    title: "No Sign-Up",
    desc: "Start building immediately, no account required",
  },
];

// ── Main page ─────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { resume } = useResume();

  const [view, setView] = useState<"landing" | "builder">("landing");
  const [leftTab, setLeftTab] = useState<"editor" | "customize">("editor");
  const [mobileTab, setMobileTab] = useState<"editor" | "preview" | "customize">("editor");
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set(["personal"])
  );
  const [isMobile, setIsMobile] = useState(false);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const toggleSection = (key: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const handleExportPDF = useCallback(async () => {
    const el = document.getElementById("resume-content");
    if (!el) return;
    setExporting(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pdfW = 210;
      const pdfH = 297;
      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const imgH = pdfW * (canvas.height / canvas.width);

      if (imgH <= pdfH) {
        pdf.addImage(imgData, "JPEG", 0, 0, pdfW, imgH);
      } else {
        const pageHPx = (pdfH / pdfW) * canvas.width;
        let yOff = 0;
        let page = 0;
        while (yOff < canvas.height) {
          if (page > 0) pdf.addPage();
          const sliceH = Math.min(pageHPx, canvas.height - yOff);
          const pc = document.createElement("canvas");
          pc.width = canvas.width;
          pc.height = sliceH;
          pc.getContext("2d")?.drawImage(
            canvas,
            0,
            yOff,
            canvas.width,
            sliceH,
            0,
            0,
            canvas.width,
            sliceH
          );
          pdf.addImage(
            pc.toDataURL("image/jpeg", 0.95),
            "JPEG",
            0,
            0,
            pdfW,
            (sliceH / canvas.width) * pdfW
          );
          yOff += pageHPx;
          page++;
        }
      }

      const name = resume.personalInfo.name || "resume";
      pdf.save(`${name.replace(/\s+/g, "_")}_resume.pdf`);
    } catch (e) {
      console.error("PDF export failed:", e);
    } finally {
      setExporting(false);
    }
  }, [resume.personalInfo.name]);

  const TemplateComp =
    resume.theme.template === "classic"
      ? ClassicTemplate
      : resume.theme.template === "creative"
      ? CreativeTemplate
      : ModernTemplate;

  // ── Landing ───────────────────────────────────────────────────────────────
  if (view === "landing") {
    return (
      <div className="landing-root">
        {/* Background layers */}
        <div className="landing-grid" />
        <div className="landing-orb landing-orb-1" />
        <div className="landing-orb landing-orb-2" />

        <Header showBuilder={false} />

        <main style={{ flex: 1, position: "relative", zIndex: 1 }}>
          {/* ── Hero ── */}
          <section className="landing-hero">
            {/* Left: text */}
            <div className="landing-hero-text">
              <div className="landing-badge">
                <Zap size={12} />
                Free · Privacy-First · No Sign-Up
              </div>

              <h1 className="landing-h1">
                Build a Resume<br />
                <span className="gradient-word">That Gets You Hired</span>
              </h1>

              <p className="landing-sub">
                Create a professional, ATS-optimized resume in minutes. Live
                preview, three stunning templates, and instant PDF export —
                completely free.
              </p>

              <div className="landing-ctas">
                <button
                  className="btn-liquid-glass btn-liquid-glass--primary"
                  onClick={() => setView("builder")}
                >
                  <FileText size={17} />
                  Start Building Free
                  <ArrowRight size={15} />
                </button>
                <button className="btn-liquid-glass" onClick={() => setView("builder")}>
                  <Eye size={16} />
                  See Templates
                </button>
              </div>

              {/* Trust row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  marginTop: 4,
                }}
              >
                {[
                  { icon: Shield, label: "100% Private" },
                  { icon: Download, label: "Free PDF Export" },
                  { icon: CheckCircle, label: "ATS Optimized" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      fontSize: 12,
                      color: "#475569",
                      fontWeight: 500,
                    }}
                  >
                    <Icon size={13} color="#6366f1" />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: 3D Card */}
            <div className="landing-hero-visual">
              <div className="card-3d-scene">
                {/* Floating badge above card */}
                <div className="card-float-tag">
                  ATS Score: 94/100
                </div>

                <div className="card-3d">
                  {/* Avatar + name */}
                  <div className="rc-avatar" />
                  <div className="rc-name" />
                  <div className="rc-title" />
                  <div className="rc-divider" />

                  {/* Experience */}
                  <div className="rc-section-label" />
                  <div className="rc-line" style={{ width: "85%" }} />
                  <div className="rc-line" style={{ width: "70%" }} />
                  <div className="rc-line" style={{ width: "60%" }} />

                  <div style={{ marginTop: 16 }} />
                  <div className="rc-divider" />

                  {/* Skills */}
                  <div className="rc-section-label" />
                  <div className="rc-tag-row">
                    <div className="rc-tag" style={{ width: 54 }} />
                    <div className="rc-tag" style={{ width: 48 }} />
                    <div className="rc-tag" style={{ width: 60 }} />
                  </div>
                  <div className="rc-tag-row">
                    <div className="rc-tag" style={{ width: 44 }} />
                    <div className="rc-tag" style={{ width: 56 }} />
                  </div>

                  {/* ATS badge */}
                  <div className="rc-ats-badge">
                    <span className="rc-ats-num">94</span>
                    <span className="rc-ats-label">ATS</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── Features ── */}
          <section className="landing-features">
            <h2 className="landing-features-title">
              Everything you need to land the interview
            </h2>

            <div className="landing-features-grid">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="feature-card-3d"
                >
                  <div className="feature-icon-wrap">
                    <f.icon size={20} color="#818cf8" />
                  </div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-desc">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
  }

  // ── Builder ───────────────────────────────────────────────────────────────

  const editorAccordion = (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <SectionAccordion
        label="Personal Info"
        icon={<User size={14} />}
        isOpen={openSections.has("personal")}
        onToggle={() => toggleSection("personal")}
      >
        <PersonalInfoEditor />
      </SectionAccordion>

      {resume.sectionOrder.map((key) => {
        const meta = SECTION_META[key];
        const IconComp = meta ? SECTION_ICONS[meta.icon] : null;
        const EditorComp = SECTION_EDITORS[key];
        if (!meta || !EditorComp) return null;
        return (
          <SectionAccordion
            key={key}
            label={meta.label}
            icon={IconComp ? <IconComp size={14} /> : <FileText size={14} />}
            isOpen={openSections.has(key)}
            onToggle={() => toggleSection(key)}
          >
            <EditorComp />
          </SectionAccordion>
        );
      })}
    </div>
  );

  const customizePanel = (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="card" style={{ padding: 20 }}>
        <h3
          style={{
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 16,
            color: "var(--color-text)",
          }}
        >
          Section Order
        </h3>
        <SectionReorderer />
      </div>
    </div>
  );

  const previewPanel = (
    <>
      <div className="resume-preview-container">
        <TemplateComp data={resume} />
      </div>
      <ATSScore />
    </>
  );

  const tabBtn = (
    t: "editor" | "preview" | "customize",
    active: "editor" | "preview" | "customize",
    onClick: () => void
  ) => (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        padding: "12px 4px",
        fontSize: 12,
        fontWeight: 600,
        background: "none",
        border: "none",
        borderBottom: `2px solid ${active === t ? "var(--color-primary)" : "transparent"}`,
        color:
          active === t
            ? "var(--color-primary)"
            : "var(--color-text-muted)",
        cursor: "pointer",
        transition: "all var(--transition-fast)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
      }}
    >
      {t === "editor" ? (
        <Pencil size={13} />
      ) : t === "preview" ? (
        <Eye size={13} />
      ) : (
        <Settings2 size={13} />
      )}
      {t.charAt(0).toUpperCase() + t.slice(1)}
    </button>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "var(--color-bg)",
      }}
    >
      <Header
        onExport={exporting ? undefined : handleExportPDF}
        showBuilder={true}
      />

      {/* Mobile tabs */}
      {isMobile && (
        <div
          style={{
            position: "sticky",
            top: 64,
            zIndex: 40,
            background: "var(--color-surface)",
            borderBottom: "1px solid var(--color-border)",
            display: "flex",
          }}
        >
          {tabBtn("editor", mobileTab, () => setMobileTab("editor"))}
          {tabBtn("preview", mobileTab, () => setMobileTab("preview"))}
          {tabBtn("customize", mobileTab, () => setMobileTab("customize"))}
        </div>
      )}

      {/* Builder layout */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          maxWidth: 1440,
          margin: "0 auto",
          width: "100%",
          padding: isMobile ? "16px" : "24px",
          gap: 24,
          alignItems: "flex-start",
        }}
      >
        {/* Left panel */}
        <div
          style={{
            display:
              isMobile && mobileTab !== "editor" ? "none" : "flex",
            flexDirection: "column",
            width: isMobile ? "100%" : 468,
            flexShrink: 0,
            minWidth: 0,
          }}
        >
          {/* Desktop: editor / customize tabs */}
          {!isMobile && (
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid var(--color-border)",
                marginBottom: 16,
              }}
            >
              {(["editor", "customize"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setLeftTab(t)}
                  style={{
                    padding: "10px 16px",
                    fontSize: 13,
                    fontWeight: 600,
                    background: "none",
                    border: "none",
                    borderBottom: `2px solid ${leftTab === t ? "var(--color-primary)" : "transparent"}`,
                    color:
                      leftTab === t
                        ? "var(--color-primary)"
                        : "var(--color-text-secondary)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    transition: "all var(--transition-fast)",
                  }}
                >
                  {t === "editor" ? (
                    <Pencil size={14} />
                  ) : (
                    <Settings2 size={14} />
                  )}
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          )}

          {(!isMobile ? leftTab === "editor" : true) && editorAccordion}
          {!isMobile && leftTab === "customize" && customizePanel}
        </div>

        {/* Right panel */}
        <div
          style={{
            display:
              isMobile && mobileTab === "editor" ? "none" : "flex",
            flexDirection: "column",
            flex: 1,
            minWidth: 0,
            gap: 16,
            position: isMobile ? "static" : "sticky",
            top: isMobile ? undefined : 88,
          }}
        >
          {/* Mobile: customize tab */}
          {isMobile && mobileTab === "customize" && (
            <>
              {customizePanel}
              <div className="card" style={{ padding: 20 }}>
                <TemplateSelector />
              </div>
            </>
          )}

          {/* Preview (shown on desktop + mobile preview tab) */}
          {(!isMobile || mobileTab === "preview") && previewPanel}

          {/* Desktop: template selector always in right panel */}
          {!isMobile && (
            <div className="card" style={{ padding: 20 }}>
              <TemplateSelector />
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
