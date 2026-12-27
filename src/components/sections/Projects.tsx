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
    <section id="projects" className="py-20 md:py-28 bg-[#0B0C11] border-t border-[#262938]/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <LangFade>
              <p className="font-mono text-xs tracking-wider text-[#F5A623] mb-2">
                {copy.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
                {copy.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-400">
                {copy.description}
              </p>
            </LangFade>

            <div className="flex items-center gap-4 shrink-0 text-xs font-mono text-zinc-500">
              <span>
                {String(PROJECTS.length).padStart(2, "0")} {copy.countLabel}
              </span>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 hover:text-[#F5A623] transition-colors"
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
