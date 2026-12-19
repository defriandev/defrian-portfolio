import React from "react";
import Link from "next/link";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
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
  const statusColor = {
    Completed: "text-emerald-400",
    "In Progress": "text-[#F5A623]",
    Planned: "text-zinc-500",
  };

  const imageSrc = primaryImage?.src || project.fallbackImage;
  const imageAlt = primaryImage?.alt || `${project.title} preview`;
  const imageWidth = primaryImage?.width || 800;
  const imageHeight = primaryImage?.height || 450;

  return (
    <SpotlightCard
      className={cn(
        "flex flex-col h-auto bg-[#161822] border border-[#262938] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#F5A623]/50 hover:shadow-xl hover:shadow-black/40 focus-within:-translate-y-1 focus-within:border-[#F5A623]/50",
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
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Plain monospace metadata line instead of pill badges */}
          <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px] font-mono uppercase tracking-wider">
            <span className="text-[#F5A623]">{project.role}</span>
            <span className={statusColor[project.status]}>{project.status}</span>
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

        {/* Clean monospace tech list */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-block px-2 py-0.5 text-[11px] font-mono text-zinc-400 bg-[#0F1016] border border-[#262938] rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 py-3.5 bg-[#12141D] border-t border-[#262938] flex items-center justify-between gap-2 z-10">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5A623] hover:text-[#FBBF24] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
        >
          <span>Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2.5">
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
            <span className="text-[11px] font-mono text-zinc-500">
              Preview only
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
    </SpotlightCard>
  );
};
