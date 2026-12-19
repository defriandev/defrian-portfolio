import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsSlider } from "@/components/sections/SkillsSlider";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Primitives";

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-24 bg-[#0F1016] border-t border-[#262938]/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SkillsSlider
          groups={SKILL_GROUPS}
          header={
            <Reveal>
              <SectionHeading
                badge="Technical Skills"
                title="Tools & Technologies."
                description="Frontend specializations, backend integrations, and developer tooling used across projects and internship work."
              />
            </Reveal>
          }
        />

        <p className="mt-6 text-xs sm:text-sm text-zinc-500">
          <span className="font-mono text-[#F5A623]">Working style:</span>{" "}
          Team leadership, cross-team coordination with backend/QA/PM, and cross-layer bug investigation.
        </p>
      </div>
    </section>
  );
};
