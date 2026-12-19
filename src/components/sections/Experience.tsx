import React from "react";
import { TimelineInteractive } from "@/components/sections/TimelineInteractive";
import { CertificateShowcase } from "@/components/ui/CertificateShowcase";
import { TIMELINE_ITEMS } from "@/data/portfolio";
import { CertificateItem } from "@/types";
import { Reveal } from "@/components/motion/Primitives";

interface ExperienceProps {
  certificates?: CertificateItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ certificates = [] }) => {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-[#0F1016] border-t border-[#262938]/80 overflow-visible"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F5A623]">
              My Timeline
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400">
              Select a milestone to view my practical internship (PKL), academic background, and leadership roles.
            </p>
          </div>
        </Reveal>

        <TimelineInteractive items={TIMELINE_ITEMS} />

        {/* Certificates Compact Row with Hover Preview & Click Lightbox */}
        <CertificateShowcase certificates={certificates} />
      </div>
    </section>
  );
};
