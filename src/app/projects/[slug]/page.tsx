import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Layers,
  UserCheck,
  Target,
  Wrench,
  Trophy,
  Link2,
} from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { getAvailableScreenshots } from "@/lib/assets";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/Icons";
import { ProjectGalleryCarousel } from "@/components/ui/ProjectGalleryCarousel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Defrian.dev",
    };
  }

  return {
    title: `${project.title} | Case Study — Defrian.dev`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Defrian Bagus Dewanta Putra`,
      description: project.description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Case Study — Defrian.dev`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const availableScreenshots = getAvailableScreenshots(project);

  const hasRealText = (value?: string): value is string =>
    Boolean(
      value &&
        value.trim().length > 0 &&
        !value.trim().toUpperCase().startsWith("TODO")
    );

  const realFrontendDecisions = (project.keyFrontendDecisions ?? []).filter(
    (decision) => hasRealText(decision)
  );

  const statusStyles = {
    Completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
    "In Progress": "bg-[#F5A623]/10 text-[#F5A623] border-[#F5A623]/25",
    Planned: "bg-zinc-800 text-zinc-400 border-zinc-700",
  };

  return (
    <div className="min-h-screen bg-[#0F1016] text-zinc-100 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back button */}
          <ScrollReveal delay={0.05} duration={0.4}>
            <div className="mb-8">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-[#F5A623] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span>Back to all projects</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Project Header */}
          <ScrollReveal delay={0.1} duration={0.5}>
            <header className="mb-10 pb-8 border-b border-[#262938]">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#F5A623]/10 text-[#F5A623] border border-[#F5A623]/25">
                  {project.role}
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${statusStyles[project.status]}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {project.status}
                </span>

                <span className="text-xs text-zinc-500 font-medium">
                  Built with sample data for demonstration
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-100 mb-4">
                {project.title}
              </h1>

              <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed font-normal">
                {project.tagline}
              </p>

              {/* Actions Bar */}
              <div className="flex flex-wrap items-center gap-3.5 mt-6">
                {project.demoStatus === "live" && project.liveUrl ? (
                  <Button
                    href={project.liveUrl}
                    variant="primary"
                    size="md"
                    icon={<ExternalLink className="w-4 h-4" />}
                    iconPosition="right"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </Button>
                ) : (
                  <span className="inline-flex items-center px-3.5 py-2 text-xs font-medium text-zinc-400 bg-[#161822] border border-[#262938] rounded-lg">
                    Demo coming soon
                  </span>
                )}

                {project.repoUrl && (
                  <Button
                    href={project.repoUrl}
                    variant="outline"
                    size="md"
                    icon={<GithubIcon className="w-4 h-4" />}
                    iconPosition="left"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source Code
                  </Button>
                )}
              </div>
            </header>
          </ScrollReveal>

          {/* Project Screenshots Carousel */}
          <ScrollReveal delay={0.12} duration={0.5}>
            <ProjectGalleryCarousel
              screenshots={availableScreenshots}
              fallbackImage={project.fallbackImage}
              projectTitle={project.title}
            />
          </ScrollReveal>

          {/* Optional Lazy-Loaded Preview Video */}
          {project.previewVideo?.src && (
            <ScrollReveal delay={0.13}>
              <div className="mb-12 rounded-2xl overflow-hidden border border-[#262938] shadow-sm bg-[#0B0C11]">
                <video
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster={project.previewVideo.poster}
                  className="w-full h-auto max-h-[480px]"
                  aria-label={`${project.title} preview video`}
                >
                  <source
                    src={project.previewVideo.src}
                    type={project.previewVideo.type ?? "video/mp4"}
                  />
                </video>
              </div>
            </ScrollReveal>
          )}

          {/* Project Details Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Narrative Column */}
            <div className="lg:col-span-8 space-y-8">
              <ScrollReveal delay={0.14}>
                <section>
                  <h2 className="text-xl font-bold text-zinc-100 mb-3 flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-[#F5A623]" />
                    Role &amp; Overview
                  </h2>
                  <p className="text-sm font-semibold text-[#F5A623] mb-2">
                    {project.role}
                  </p>
                  <p className="text-zinc-300 leading-relaxed text-base">
                    {project.longDescription || project.description}
                  </p>
                </section>
              </ScrollReveal>

              {hasRealText(project.problem) && (
                <ScrollReveal delay={0.16}>
                  <section className="p-5 bg-[#161822] border border-[#262938] rounded-xl">
                    <h2 className="text-lg font-bold text-zinc-100 mb-2 flex items-center gap-2">
                      <Target className="w-5 h-5 text-[#F5A623]" />
                      Problem
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {project.problem}
                    </p>
                  </section>
                </ScrollReveal>
              )}

              {realFrontendDecisions.length > 0 && (
                <ScrollReveal delay={0.18}>
                  <section>
                    <h2 className="text-xl font-bold text-zinc-100 mb-4 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-[#F5A623]" />
                      Key Frontend Decisions
                    </h2>
                    <ul className="space-y-2.5 list-disc list-outside ml-5 text-sm text-zinc-300">
                      {realFrontendDecisions.map((decision, idx) => (
                        <li key={idx}>{decision}</li>
                      ))}
                    </ul>
                  </section>
                </ScrollReveal>
              )}

              {project.keyFeatures.length > 0 && (
                <ScrollReveal delay={0.19}>
                  <section>
                    <h2 className="text-xl font-bold text-zinc-100 mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      Implemented Features
                    </h2>
                    <div className="space-y-3">
                      {project.keyFeatures.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 bg-[#161822] border border-[#262938] rounded-xl hover:border-[#F5A623]/40 transition-colors"
                        >
                          <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-sm text-zinc-200 font-medium leading-normal">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                </ScrollReveal>
              )}

              {hasRealText(project.challenges) && (
                <ScrollReveal delay={0.2}>
                  <section className="p-5 bg-[#161822] border border-[#262938] rounded-xl">
                    <h2 className="text-lg font-bold text-zinc-100 mb-2 flex items-center gap-2">
                      <Wrench className="w-5 h-5 text-zinc-300" />
                      Challenges
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {project.challenges}
                    </p>
                  </section>
                </ScrollReveal>
              )}

              {hasRealText(project.result) && (
                <ScrollReveal delay={0.22}>
                  <section className="p-5 bg-[#161822] border border-[#262938] rounded-xl">
                    <h2 className="text-lg font-bold text-zinc-100 mb-2 flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-[#F5A623]" />
                      Result
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {project.result}
                    </p>
                  </section>
                </ScrollReveal>
              )}
            </div>

            {/* Sidebar Column */}
            <aside className="lg:col-span-4 space-y-6">
              <ScrollReveal delay={0.2}>
                <div className="bg-[#161822] border border-[#262938] rounded-2xl p-5 sm:p-6">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 mb-4 pb-2 border-b border-[#262938]">
                    Tech Stack &amp; Details
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs text-zinc-500 font-medium block mb-1">
                        Role
                      </span>
                      <span className="text-sm font-semibold text-zinc-200">
                        {project.role}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-zinc-500 font-medium block mb-1">
                        Status
                      </span>
                      <span className="text-sm font-semibold text-zinc-200">
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-zinc-500 font-medium block mb-2">
                        Tech Stack
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-medium text-zinc-300 bg-[#1E2130] border border-[#2C3044] rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#262938]">
                      <span className="text-xs text-zinc-500 font-medium flex items-center gap-1.5 mb-2">
                        <Link2 className="w-3.5 h-3.5" />
                        Links
                      </span>
                      <div className="flex flex-col gap-2">
                        {project.demoStatus === "live" && project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-950 bg-[#F5A623] hover:bg-[#FBBF24] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center px-3 py-2 text-xs font-medium text-zinc-400 bg-[#0F1016] border border-[#262938] rounded-lg">
                            Demo coming soon
                          </span>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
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

              {/* Contact Callout */}
              <ScrollReveal delay={0.25}>
                <div className="bg-[#161822] border border-[#F5A623]/25 rounded-2xl p-5 hover:border-[#F5A623]/50 transition-colors">
                  <h2 className="text-sm font-bold text-[#F5A623] mb-1">
                    Interested in this project?
                  </h2>
                  <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
                    Feel free to reach out to discuss the frontend implementation or source code.
                  </p>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 hover:text-[#F5A623] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
                  >
                    Discuss this project &rarr;
                  </Link>
                </div>
              </ScrollReveal>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
