"use client";

import React from "react";
import { ProjectAccordion } from "@/components/sections/ProjectAccordion";
import { PROJECTS, CONTACT_INFO } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { LangFade } from "@/components/motion/LangFade";
import { Reveal } from "@/components/motion/Primitives";

interface PrimaryImageMap {
  [slug: string]: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

interface ProjectsProps {
  primaryImages?: PrimaryImageMap;
}

export const Projects: React.FC<ProjectsProps> = ({ primaryImages }) => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].projects;

  return (
    <section id="projects" className="py-20 md:py-28 bg-[var(--bg-secondary)] border-t border-[var(--border-main)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <LangFade>
              <p className="font-mono text-xs tracking-wider text-[var(--accent-text)] mb-2">
                {copy.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-1)]">
                {copy.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[var(--text-3)]">
                {copy.description}
              </p>
            </LangFade>

            <div className="flex items-center gap-4 shrink-0 text-xs font-mono text-[var(--text-4)]">
              <span>
                {String(PROJECTS.length).padStart(2, "0")} {copy.countLabel}
              </span>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-2)] hover:text-[var(--accent-text)] transition-colors"
              >
                GitHub &rarr;
              </a>
            </div>
          </div>
        </Reveal>

        <ProjectAccordion projects={PROJECTS} primaryImages={primaryImages} />
      </div>
    </section>
  );
};
