import { type ResumeData } from "@/types/resume";

export interface ATSCheck {
  label: string;
  passed: boolean;
  weight: number;
  suggestion?: string;
}

export interface ATSResult {
  score: number;
  checks: ATSCheck[];
}

export function calculateATSScore(resume: ResumeData): ATSResult {
  const checks: ATSCheck[] = [];

  // 1. Contact info completeness
  const { personalInfo } = resume;
  const hasName = personalInfo.name.trim().length > 0;
  const hasEmail = personalInfo.email.trim().length > 0;
  const hasPhone = personalInfo.phone.trim().length > 0;
  const hasLocation = personalInfo.location.trim().length > 0;
  const contactScore = [hasName, hasEmail, hasPhone, hasLocation].filter(Boolean).length;

  checks.push({
    label: "Contact information complete",
    passed: contactScore >= 3,
    weight: 15,
    suggestion:
      contactScore < 3
        ? "Add your name, email, phone, and location for best results."
        : undefined,
  });

  // 2. Professional summary present & adequate length
  const summaryLen = resume.summary.trim().length;
  checks.push({
    label: "Professional summary present",
    passed: summaryLen >= 50,
    weight: 12,
    suggestion:
      summaryLen < 50
        ? "Write at least 2-3 sentences summarizing your experience and goals."
        : undefined,
  });

  // 3. Work experience listed
  checks.push({
    label: "Work experience listed",
    passed: resume.experience.length > 0,
    weight: 18,
    suggestion:
      resume.experience.length === 0
        ? "Add at least one work experience entry."
        : undefined,
  });

  // 4. Bullet points in experience
  const totalBullets = resume.experience.reduce(
    (sum, e) => sum + e.bullets.filter((b) => b.trim().length > 0).length,
    0
  );
  checks.push({
    label: "Achievement bullet points (3+)",
    passed: totalBullets >= 3,
    weight: 12,
    suggestion:
      totalBullets < 3
        ? "Add detailed bullet points describing your achievements with metrics."
        : undefined,
  });

  // 5. Education section
  checks.push({
    label: "Education section present",
    passed: resume.education.length > 0,
    weight: 10,
    suggestion:
      resume.education.length === 0
        ? "Add your educational background."
        : undefined,
  });

  // 6. Skills section
  const totalSkills = resume.skills.reduce(
    (sum, s) => sum + s.skills.length,
    0
  );
  checks.push({
    label: "Skills section with 5+ skills",
    passed: totalSkills >= 5,
    weight: 12,
    suggestion:
      totalSkills < 5
        ? "Add at least 5 relevant skills to improve keyword matching."
        : undefined,
  });

  // 7. Standard date formats
  const allDates = [
    ...resume.experience.flatMap((e) => [e.startDate, e.endDate]),
    ...resume.education.flatMap((e) => [e.startDate, e.endDate]),
  ].filter((d) => d.trim().length > 0);

  const hasStandardDates = allDates.length > 0;
  checks.push({
    label: "Date information included",
    passed: hasStandardDates,
    weight: 8,
    suggestion: !hasStandardDates
      ? "Include start and end dates for your experience and education."
      : undefined,
  });

  // 8. Proper section headings (implied by having sections in the data)
  const activeSections = resume.sectionOrder.filter((s) => {
    switch (s) {
      case "summary": return resume.summary.trim().length > 0;
      case "experience": return resume.experience.length > 0;
      case "education": return resume.education.length > 0;
      case "skills": return resume.skills.length > 0;
      case "projects": return resume.projects.length > 0;
      case "certifications": return resume.certifications.length > 0;
      default: return false;
    }
  });
  checks.push({
    label: "3+ sections filled out",
    passed: activeSections.length >= 3,
    weight: 8,
    suggestion:
      activeSections.length < 3
        ? "Fill out at least 3 resume sections for a well-rounded profile."
        : undefined,
  });

  // 9. No empty fields in experience entries
  const experienceFilled = resume.experience.every(
    (e) => e.company.trim() && e.role.trim()
  );
  checks.push({
    label: "Experience entries complete",
    passed: resume.experience.length === 0 || experienceFilled,
    weight: 5,
    suggestion:
      !experienceFilled
        ? "Fill in company name and role for all experience entries."
        : undefined,
  });

  // Calculate score
  const maxWeight = checks.reduce((sum, c) => sum + c.weight, 0);
  const earnedWeight = checks
    .filter((c) => c.passed)
    .reduce((sum, c) => sum + c.weight, 0);

  const score = maxWeight > 0 ? Math.round((earnedWeight / maxWeight) * 100) : 0;

  return { score, checks };
}
