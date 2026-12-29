"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ResumeDoodle from "./resume-doodle";

// One-page CVs served from public/me. /me/cv.pdf is a copy of the software one.
const RESUMES = [
  {
    id: "software",
    label: "Software",
    path: "/me/Abdulqader_Alshihabi_Software_Engineer_CV.pdf",
  },
  {
    id: "ai",
    label: "AI & ML",
    path: "/me/Abdulqader_Alshihabi_AI_Engineer_CV.pdf",
  },
  {
    id: "data",
    label: "Data Analyst",
    path: "/me/Abdulqader_Alshihabi_Data_Analyst_CV.pdf",
  },
];

export default function ResumeView() {
  const [resume, setResume] = useState(RESUMES[0]);

  return (
    <div className="flex min-h-screen flex-col font-sans">
      {/* Hide the global nav on mobile, only while this page is mounted */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width: 767px){ header { display: none !important; } }",
        }}
      />

      {/* Top bar: back (left) + download (right) */}
      <div className="mx-auto w-full max-w-4xl shrink-0 px-4 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <div
            role="group"
            aria-label="Choose a CV"
            className="flex rounded-full border border-border/60 p-1"
          >
            {RESUMES.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={r.id === resume.id}
                onClick={() => setResume(r)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm transition-colors",
                  r.id === resume.id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
          <Button>
            <a
              href={resume.path}
              download
              className="flex gap-2 text-sm transition-colors hover:text-foreground"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              Download PDF
            </a>
          </Button>
        </motion.div>
      </div>

      {/* PDF viewer — centered on mobile (short A4 card), top-aligned on desktop (tall) */}
      <div className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-2 pb-6 md:items-start md:px-4 md:pb-24">
        {/* opacity-only animation: a transformed ancestor would trap the fixed doodle FAB */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="aspect-[210/297] w-full overflow-hidden rounded-2xl bg-white shadow-xl"
        >
          <ResumeDoodle
            key={resume.id}
            src={`${resume.path}#toolbar=0&navpanes=0&view=FitH`}
            title={`Abdulqader Alshihabi — ${resume.label} résumé`}
          />
        </motion.div>
      </div>
    </div>
  );
}
