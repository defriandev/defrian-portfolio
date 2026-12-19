import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { HorizontalSlider } from "@/components/ui/HorizontalSlider";
import { PROJECTS, CONTACT_INFO } from "@/data/portfolio";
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
  return (
    <section id="projects" className="py-20 md:py-28 bg-[#0B0C11] border-t border-[#262938]/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <HorizontalSlider
          ariaLabel="Selected projects horizontal slider"
          header={
            <Reveal>
              <SectionHeading
                badge="Projects"
                title="Selected Projects."
                description="Web applications built with React, Next.js, TypeScript, and Go/PostgreSQL integrations."
              />
            </Reveal>
          }
        >
          <div className="flex gap-6 items-stretch pr-6">
            {PROJECTS.map((project) => (
              <div
                key={project.slug}
                className="w-[85vw] sm:w-[440px] lg:w-[480px] shrink-0 snap-start flex"
              >
                <ProjectCard
                  project={project}
                  primaryImage={primaryImages?.[project.slug]}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </HorizontalSlider>

        <div className="mt-8 flex justify-end">
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm font-mono text-zinc-400 hover:text-[#F5A623] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
          >
            All repositories on GitHub &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};
