"use client";

import React from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { TimelineInteractive } from "@/components/sections/TimelineInteractive";
import { CertificateShowcase } from "@/components/ui/CertificateShowcase";
import { TIMELINE_ITEMS, CONTACT_INFO } from "@/data/portfolio";
import { CertificateItem } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { LangFade } from "@/components/motion/LangFade";
import { Reveal } from "@/components/motion/Primitives";

interface ExperienceProps {
  certificates?: CertificateItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ certificates = [] }) => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].experience;

  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-main)] overflow-visible"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <LangFade>
              <p className="font-mono text-xs tracking-wider text-[var(--accent-text)] mb-2">
                {copy.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-1)] leading-tight">
                {copy.titleLine1}
                <br />
                {copy.titleLine2}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--text-3)] max-w-xl">
                {copy.description}
              </p>
            </LangFade>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-xl bg-[var(--surface-1)] border border-[var(--border-strong)] text-[var(--text-2)] hover:border-[#F5A623]/60 hover:text-[var(--text-1)] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
              </a>
              <a
                href="/cv/Defrian_Bagus_Dewanta_Putra_CV.pdf"
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-[#F5A623] text-slate-950 hover:bg-[#FBBF24] transition-colors"
              >
                <span>{copy.fullCv}</span>
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <TimelineInteractive items={TIMELINE_ITEMS} />

        <CertificateShowcase certificates={certificates} />
      </div>
    </section>
  );
};
