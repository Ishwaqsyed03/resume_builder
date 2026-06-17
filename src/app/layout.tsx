import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ResumeProvider } from "@/context/ResumeContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ResumeForge — Free Resume Builder",
  description:
    "Build a professional, ATS-optimized resume for free. Live preview, three templates, instant PDF export. No sign-up required. Your data never leaves your browser.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="animated-bg" />
        <ResumeProvider>{children}</ResumeProvider>
      </body>
    </html>
  );
}
