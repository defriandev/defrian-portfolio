import React from "react";
import { SkillsSlider } from "@/components/sections/SkillsSlider";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Primitives";

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-20 md:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-main)] transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SkillsSlider groups={SKILL_GROUPS} />
        </Reveal>
      </div>
    </section>
  );
};
