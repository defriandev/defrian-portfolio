"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Project, ProjectScreenshot } from "@/types";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/Icons";
import { ProjectGalleryCarousel } from "@/components/ui/ProjectGalleryCarousel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECT_ID_OVERRIDES, UI_COPY } from "@/data/translations";

interface ProjectDetailViewProps {
  project: Project;
  availableScreenshots: ProjectScreenshot[];
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  availableScreenshots,
}) => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].projects;

  const localized =
    lang === "id" && PROJECT_ID_OVERRIDES[project.slug]
      ? {
          ...project,
          ...PROJECT_ID_OVERRIDES[project.slug],
        }
      : project;

  const hasRealText = (value?: string): value is string =>
    Boolean(
      value &&
        value.trim().length > 0 &&
        !value.trim().toUpperCase().startsWith("TODO")
    );

  const realFrontendDecisions = (localized.keyFrontendDecisions ?? []).filter(
    (decision) => hasRealText(decision)
  );

  const statusColor = {
    Completed: "text-emerald-400",
    "In Progress": "text-[#F5A623]",
    Planned: "text-zinc-500",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb / Back button */}
      <ScrollReveal delay={0.05} duration={0.4}>
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-[#F5A623] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>{copy.backToAll}</span>
          </Link>
        </div>
      </ScrollReveal>

      {/* Project Header */}
      <ScrollReveal delay={0.1} duration={0.5}>
        <header className="mb-10 pb-8 border-b border-[#262938]">
          <p className="text-xs font-mono uppercase tracking-wider mb-4 text-zinc-500">
            <span className="text-[#F5A623]">{localized.role}</span>
            <span className="mx-2 text-zinc-700">•</span>
            <span className={statusColor[localized.status]}>{localized.status}</span>
            <span className="mx-2 text-zinc-700">•</span>
            <span>{copy.sampleDataNote}</span>
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-100 mb-4">
            {localized.title}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed font-normal">
            {localized.tagline}
          </p>

          {/* Actions Bar */}
          <div className="flex flex-wrap items-center gap-3.5 mt-6">
            {localized.demoStatus === "live" && localized.liveUrl ? (
              <Button
                href={localized.liveUrl}
                variant="primary"
                size="md"
                icon={<ExternalLink className="w-4 h-4" />}
                iconPosition="right"
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.liveDemo}
              </Button>
            ) : (
              <span className="text-xs font-mono text-zinc-500 px-3 py-2 border border-[#262938] rounded-lg">
                {copy.previewOnly}
              </span>
            )}

            {localized.repoUrl && (
              <Button
                href={localized.repoUrl}
                variant="outline"
                size="md"
                icon={<GithubIcon className="w-4 h-4" />}
                iconPosition="left"
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.sourceCode}
              </Button>
            )}
          </div>
        </header>
      </ScrollReveal>

      {/* Project Screenshots Carousel */}
      <ScrollReveal delay={0.12} duration={0.5}>
        <ProjectGalleryCarousel
          screenshots={availableScreenshots}
          fallbackImage={localized.fallbackImage}
          projectTitle={localized.title}
        />
      </ScrollReveal>

      {/* Optional Lazy-Loaded Preview Video */}
      {localized.previewVideo?.src && (
        <ScrollReveal delay={0.13}>
          <div className="mb-12 rounded-2xl overflow-hidden border border-[#262938] shadow-sm bg-[#0B0C11]">
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={localized.previewVideo.poster}
              className="w-full h-auto max-h-[480px]"
              aria-label={`${localized.title} preview video`}
            >
              <source
                src={localized.previewVideo.src}
                type={localized.previewVideo.type ?? "video/mp4"}
              />
            </video>
          </div>
        </ScrollReveal>
      )}

      {/* Project Details Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <ScrollReveal delay={0.14}>
            <section>
              <h2 className="text-xl font-bold text-zinc-100 mb-3">
                {copy.roleOverviewHeading}
              </h2>
              <p className="text-sm font-mono text-[#F5A623] mb-2">
                {localized.role}
              </p>
              <p className="text-zinc-300 leading-relaxed text-base">
                {localized.longDescription || localized.description}
              </p>
            </section>
          </ScrollReveal>

          {hasRealText(localized.problem) && (
            <ScrollReveal delay={0.16}>
              <section className="p-5 bg-[#161822] border border-[#262938] rounded-xl">
                <h2 className="text-lg font-bold text-zinc-100 mb-2">
                  {copy.stepProblem}
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {localized.problem}
                </p>
              </section>
            </ScrollReveal>
          )}

          {realFrontendDecisions.length > 0 && (
            <ScrollReveal delay={0.18}>
              <section>
                <h2 className="text-xl font-bold text-zinc-100 mb-4">
                  {copy.decisionsHeading}
                </h2>
                <ul className="space-y-2.5 list-disc list-outside ml-5 text-sm text-zinc-300">
                  {realFrontendDecisions.map((decision, idx) => (
                    <li key={idx}>{decision}</li>
                  ))}
                </ul>
              </section>
            </ScrollReveal>
          )}

          {localized.keyFeatures.length > 0 && (
            <ScrollReveal delay={0.19}>
              <section>
                <h2 className="text-xl font-bold text-zinc-100 mb-4">
                  {copy.featuresHeading}
                </h2>
                <div className="divide-y divide-[#262938] border-y border-[#262938]">
                  {localized.keyFeatures.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 py-3.5"
                    >
                      <span className="text-xs font-mono text-[#F5A623] shrink-0 mt-0.5">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span className="text-sm text-zinc-200 leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          )}

          {hasRealText(localized.challenges) && (
            <ScrollReveal delay={0.2}>
              <section className="p-5 bg-[#161822] border border-[#262938] rounded-xl">
                <h2 className="text-lg font-bold text-zinc-100 mb-2">
                  {copy.challengesHeading}
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {localized.challenges}
                </p>
              </section>
            </ScrollReveal>
          )}

          {hasRealText(localized.result) && (
            <ScrollReveal delay={0.22}>
              <section className="p-5 bg-[#161822] border border-[#262938] rounded-xl">
                <h2 className="text-lg font-bold text-zinc-100 mb-2">
                  {copy.stepOutcome}
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {localized.result}
                </p>
              </section>
            </ScrollReveal>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <ScrollReveal delay={0.2}>
            <div className="bg-[#161822] border border-[#262938] rounded-2xl p-5 sm:p-6">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 mb-4 pb-2 border-b border-[#262938]">
                {copy.detailsHeading}
              </h2>

              <div className="space-y-4">
                <div>
                  <span className="text-xs text-zinc-500 font-medium block mb-1">
                    {copy.roleLabel}
                  </span>
                  <span className="text-sm font-semibold text-zinc-200">
                    {localized.role}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-zinc-500 font-medium block mb-1">
                    {copy.statusLabel}
                  </span>
                  <span className="text-sm font-semibold text-zinc-200">
                    {localized.status}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-zinc-500 font-medium block mb-2">
                    {copy.stackLabel}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {localized.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono text-zinc-300 bg-[#0F1016] border border-[#262938] rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#262938]">
                  <span className="text-xs text-zinc-500 font-medium block mb-2">
                    {copy.linksLabel}
                  </span>
                  <div className="flex flex-col gap-2">
                    {localized.demoStatus === "live" && localized.liveUrl ? (
                      <a
                        href={localized.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-950 bg-[#F5A623] hover:bg-[#FBBF24] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
                      >
                        <span>{copy.liveDemo}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center px-3 py-2 text-xs font-mono text-zinc-500 bg-[#0F1016] border border-[#262938] rounded-lg">
                        {copy.previewOnly}
                      </span>
                    )}
                    {localized.repoUrl && (
                      <a
                        href={localized.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-3 py-2 text-xs font-semibold text-zinc-200 bg-[#0F1016] hover:bg-[#1C1F2B] border border-[#2A2D3D] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
                      >
                        <span>GitHub Repository</span>
                        <GithubIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <div className="bg-[#161822] border border-[#F5A623]/25 rounded-2xl p-5 hover:border-[#F5A623]/50 transition-colors">
              <h2 className="text-sm font-bold text-[#F5A623] mb-1">
                {copy.interestedTitle}
              </h2>
              <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
                {copy.interestedBody}
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 hover:text-[#F5A623] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
              >
                {copy.discussProject} &rarr;
              </Link>
            </div>
          </ScrollReveal>
        </aside>
      </div>
    </div>
  );
};
