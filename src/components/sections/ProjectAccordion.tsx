"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink, Plus } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Project } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECT_ID_OVERRIDES, UI_COPY } from "@/data/translations";
import { cn } from "@/lib/utils";

interface PrimaryImageMap {
  [slug: string]: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

interface ProjectAccordionProps {
  projects: Project[];
  primaryImages?: PrimaryImageMap;
}

const EASE_SILK = [0.16, 1, 0.3, 1] as const;
const SPRING_UI = { type: "spring", stiffness: 400, damping: 28 } as const;

export const ProjectAccordion: React.FC<ProjectAccordionProps> = ({
  projects,
  primaryImages,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].projects;
  const [openSlug, setOpenSlug] = useState<string>(projects[0]?.slug ?? "");

  const toggleProject = (slug: string) => {
    setOpenSlug((prev) => (prev === slug ? "" : slug));
  };

  return (
    <div className="space-y-4">
      {projects.map((project, idx) => {
        const isOpen = openSlug === project.slug;
        const primary = primaryImages?.[project.slug];
        const localized =
          lang === "id" && PROJECT_ID_OVERRIDES[project.slug]
            ? {
                ...project,
                ...PROJECT_ID_OVERRIDES[project.slug],
              }
            : project;

        const steps = [
          {
            num: 1,
            label: copy.stepProblem,
            text: localized.problem || localized.description,
            active: false,
          },
          {
            num: 2,
            label: copy.stepBuilt,
            text: localized.keyFrontendDecisions?.[0] || localized.description,
            active: false,
          },
          {
            num: 3,
            label: copy.stepOutcome,
            text:
              localized.result ||
              `Completed ${localized.title} using ${localized.techStack.slice(0, 3).join(", ")}.`,
            active: true,
          },
        ];

        return (
          <article
            key={project.slug}
            className={cn(
              "rounded-2xl border transition-colors duration-300 overflow-hidden",
              isOpen
                ? "bg-[var(--surface-1)] border-[#F5A623]/45 shadow-xl shadow-black/10"
                : "bg-[var(--surface-1)] border-[var(--border-main)] hover:border-[var(--border-strong)]"
            )}
          >
            {/* Accordion Header Row */}
            <button
              type="button"
              onClick={() => toggleProject(project.slug)}
              aria-expanded={isOpen}
              className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <span
                  className={cn(
                    "font-mono text-xs sm:text-sm shrink-0 transition-colors",
                    isOpen ? "text-[var(--accent-text)] font-semibold" : "text-[var(--text-4)]"
                  )}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div className="hidden sm:block shrink-0">
                  <ProjectCover project={localized} primaryImage={primary} compact />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-1)] truncate">
                      {localized.title}
                    </h3>
                    <span className="text-[11px] font-mono text-[var(--text-3)] bg-[var(--surface-chip)] border border-[var(--border-chip)] px-2 py-0.5 rounded">
                      {localized.role}
                    </span>
                    {localized.demoStatus === "live" && (
                      <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-500 font-semibold">
                        Live
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-3)] truncate mt-0.5">
                    {localized.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden md:inline-block font-mono text-xs text-[var(--text-4)]">
                  {localized.techStack.slice(0, 3).join(" · ")}
                </span>

                <m.span
                  aria-hidden="true"
                  animate={shouldReduceMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                  transition={SPRING_UI}
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200",
                    isOpen
                      ? "bg-[#F5A623] text-slate-950"
                      : "bg-[var(--surface-chip)] border border-[var(--border-strong)] text-[var(--text-2)]"
                  )}
                >
                  <Plus className="w-4 h-4" />
                </m.span>
              </div>
            </button>

            {/* Expanded Case Study Body */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={{
                    height: { duration: 0.36, ease: EASE_SILK },
                    opacity: { duration: 0.24, ease: EASE_SILK },
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-[var(--border-main)]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-4 items-start">
                      {/* Left: Studio Mockup Cover */}
                      <m.div
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35, delay: 0.05, ease: EASE_SILK }}
                        className="lg:col-span-6"
                      >
                        <ProjectCover
                          project={localized}
                          primaryImage={primary}
                          galleryLabel={copy.gallery}
                        />
                      </m.div>

                      {/* Right: Staggered 1-2-3 Stepped Summary */}
                      <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                        <div className="relative space-y-4">
                          <div
                            aria-hidden="true"
                            className="absolute left-3 top-3 bottom-3 w-px bg-[var(--border-main)]"
                          />

                          {steps.map((step, stepIdx) => (
                            <m.div
                              key={step.num}
                              initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: 0.07 * stepIdx + 0.06,
                                ease: EASE_SILK,
                              }}
                              className="relative flex gap-3.5"
                            >
                              <span
                                className={cn(
                                  "relative z-10 w-6 h-6 rounded-full text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5",
                                  step.active
                                    ? "bg-[#F5A623] text-slate-950"
                                    : "bg-[var(--surface-chip)] border border-[var(--border-strong)] text-[var(--text-3)]"
                                )}
                              >
                                {step.num}
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs font-mono text-[var(--text-3)] mb-1">
                                  {step.label}
                                </p>
                                <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed">
                                  {step.text}
                                </p>
                              </div>
                            </m.div>
                          ))}
                        </div>

                        {/* Role & Stack Summary */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--border-main)]">
                          <div>
                            <p className="text-[11px] font-mono text-[var(--text-4)] mb-0.5">
                              {copy.roleLabel}
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-[var(--text-1)]">
                              {localized.role}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-mono text-[var(--text-4)] mb-0.5">
                              {copy.stackLabel}
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-[var(--text-2)]">
                              {localized.techStack.join(", ")}
                            </p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          {localized.demoStatus === "live" && localized.liveUrl && (
                            <m.a
                              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                              transition={SPRING_UI}
                              href={localized.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-[#F5A623] hover:bg-[#FBBF24] rounded-lg transition-colors"
                            >
                              <span>{copy.liveDemo}</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </m.a>
                          )}

                          <m.div whileHover={shouldReduceMotion ? undefined : { y: -2 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }} transition={SPRING_UI}>
                            <Link
                              href={`/projects/${localized.slug}`}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[var(--text-2)] bg-[var(--surface-chip)] border border-[var(--border-strong)] hover:border-[#F5A623]/60 hover:text-[var(--accent-text)] rounded-lg transition-colors"
                            >
                              <span>{copy.fullCaseStudy}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                          </m.div>

                          {localized.repoUrl && (
                            <m.a
                              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                              transition={SPRING_UI}
                              href={localized.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--text-2)] bg-[var(--surface-chip)] border border-[var(--border-chip)] hover:border-[var(--border-strong)] hover:text-[var(--text-1)] rounded-lg transition-colors"
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                              <span>{copy.sourceCode}</span>
                            </m.a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
};
