import React from "react";
import Link from "next/link";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  primaryImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  primaryImage,
  className,
}) => {
  const statusStyles = {
    Completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
    "In Progress": "bg-[#F5A623]/10 text-[#F5A623] border-[#F5A623]/25",
    Planned: "bg-zinc-800 text-zinc-400 border-zinc-700",
  };

  const imageSrc = primaryImage?.src || project.fallbackImage;
  const imageAlt = primaryImage?.alt || `${project.title} preview`;
  const imageWidth = primaryImage?.width || 800;
  const imageHeight = primaryImage?.height || 450;

  return (
    <article
      className={cn(
        "group relative flex flex-col h-auto bg-[#161822] border border-[#262938] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#F5A623]/50 hover:shadow-xl hover:shadow-black/40 focus-within:-translate-y-1 focus-within:border-[#F5A623]/50",
        className
      )}
    >
      {/* Project Thumbnail Image */}
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title} case study`}
        className="block relative aspect-[16/10] w-full bg-[#0B0C11] p-2 overflow-hidden border-b border-[#262938] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
      >
        <ProjectImage
          src={imageSrc}
          fallbackSrc={project.fallbackImage}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          quality={95}
          sizes="(max-width: 768px) 85vw, 480px"
          className="w-full h-full object-contain rounded transition-transform duration-300 group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
        />
      </Link>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs text-[#F5A623] bg-[#F5A623]/10 border border-[#F5A623]/25 px-2.5 py-0.5 rounded-full font-semibold">
              {project.role}
            </span>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full border transition-colors",
                statusStyles[project.status]
              )}
            >
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  project.status === "Completed"
                    ? "bg-emerald-400"
                    : project.status === "In Progress"
                      ? "bg-[#F5A623] animate-pulse"
                      : "bg-zinc-400"
                )}
              />
              {project.status}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-zinc-100 group-hover:text-[#F5A623] transition-colors">
            <Link
              href={`/projects/${project.slug}`}
              className="focus-visible:outline-none focus-visible:underline"
            >
              {project.title}
            </Link>
          </h3>

          {/* Tagline */}
          <p className="mt-0.5 text-sm font-medium text-zinc-300">{project.tagline}</p>

          {/* Full Description */}
          <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div>
          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="inline-block px-2.5 py-1 text-xs font-medium text-zinc-300 bg-[#1E2130] border border-[#2C3044] rounded-md transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="mt-3 text-[11px] text-zinc-500">
            Built with sample data for demonstration
          </p>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-6 py-4 bg-[#12141D] border-t border-[#262938] flex items-center justify-between gap-2 z-10">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5A623] hover:text-[#FBBF24] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
        >
          <span>View Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 group-focus-within:translate-x-1" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2">
          {project.demoStatus === "live" && project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-950 bg-[#F5A623] hover:bg-[#FBBF24] rounded-md transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-zinc-400 bg-[#1C1F2B] border border-[#2A2D3D] rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse" aria-hidden="true" />
              Demo coming soon
            </span>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="p-1.5 text-zinc-400 hover:text-white transition-all rounded-md hover:bg-[#1C1F2B] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
