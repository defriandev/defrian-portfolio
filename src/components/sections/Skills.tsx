import React from "react";
import { SkillsSlider } from "@/components/sections/SkillsSlider";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Primitives";

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-28 bg-[#0F1016] border-t border-[#262938]/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SkillsSlider groups={SKILL_GROUPS} />
        </Reveal>
      </div>
    </section>
  );
};
