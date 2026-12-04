import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsSlider } from "@/components/sections/SkillsSlider";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Primitives";

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SkillsSlider
          groups={SKILL_GROUPS}
          header={
            <Reveal>
              <SectionHeading
                badge="Technical Skills"
                title="Tools & Technologies."
                description="A curated overview of my frontend specializations, backend integrations, and developer tooling."
              />
            </Reveal>
          }
        />

        {/* Working Style line */}
        <Reveal delay={0.1}>
          <div className="mt-8 p-4 bg-slate-50/70 border border-slate-200/80 rounded-xl text-xs sm:text-sm text-slate-600">
            <span className="font-semibold text-slate-900">Working Style:</span>{" "}
            Team leadership, cross-team coordination with backend/QA/PM, and cross-layer bug investigation.
          </div>
        </Reveal>
      </div>
    </section>
  );
};
