import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Primitives";

export const About: React.FC = () => {
  const details = [
    { label: "Focus", value: "React, Next.js, TypeScript, Tailwind CSS" },
    { label: "Degree", value: "D4 Teknik Informatika, Universitas Airlangga" },
    { label: "Internship", value: "Frontend Developer Intern at PT Kuanta Prima Indonesia" },
    { label: "Availability", value: "Open for Frontend Developer Internship" },
  ];

  return (
    <section
      id="about"
      className="py-20 md:py-24 bg-[#0F1016] border-t border-[#262938]/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading + Clean Editorial Specs (no SaaS icon cards) */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                badge="About Me"
                title="Focus & How I Work."
                className="mb-8 md:mb-10"
              />
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="divide-y divide-[#262938] border-y border-[#262938]">
                {details.map((item) => (
                  <div key={item.label} className="py-3.5 flex flex-col gap-0.5">
                    <dt className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-zinc-200 font-medium">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Right Column: Human Narrative */}
          <Reveal
            delay={0.1}
            className="lg:col-span-7 space-y-5 text-zinc-300 leading-relaxed text-base sm:text-lg lg:pt-2"
          >
            <p>
              My focus is building clear, reliable web interfaces using{" "}
              <span className="text-[#F5A623] font-medium">
                React, Next.js, TypeScript, and Tailwind CSS
              </span>
              . I prefer keeping components readable and easy for teammates to extend
              over clever abstractions.
            </p>
            <p className="text-zinc-400">
              When starting a feature, I map out the user flow and edge cases first:
              loading states, empty states, form validation, and mobile responsiveness.
              I rely on strict TypeScript types and small pull requests to catch issues
              early before they reach QA.
            </p>
            <p className="text-zinc-400">
              I enjoy working closely with backend engineers, designers, and QA, reading
              API contracts, verifying responses in DevTools, and iterating quickly on
              feedback.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
