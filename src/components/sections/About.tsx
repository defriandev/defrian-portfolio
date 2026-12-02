import React from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code2, Compass, Layout, Sparkles, ArrowUpRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

interface FocusPrinciple {
  icon: React.ReactNode;
  title: string;
  description: string;
  proof?: {
    label: string;
    href: string;
  };
}

export const About: React.FC = () => {
  const principles: FocusPrinciple[] = [
    {
      icon: <Layout className="w-5 h-5 text-blue-600" />,
      title: "Component Architecture",
      description:
        "I break multi-step flows and complex screens into small, typed React components with clear props and predictable state.",
      proof: {
        label: "See Studio Web Showcase",
        href: "/projects/studio-web-showcase",
      },
    },
    {
      icon: <Code2 className="w-5 h-5 text-blue-600" />,
      title: "API & State Boundaries",
      description:
        "I separate UI rendering from API fetching, schema validation, and local browser state so forms and tables stay responsive.",
      proof: {
        label: "See POS-KOPIKU",
        href: "/projects/pos-kopiku",
      },
    },
    {
      icon: <Compass className="w-5 h-5 text-blue-600" />,
      title: "Cross-Layer Debugging",
      description:
        "When a UI bug points to backend responses or database constraints, I trace network payloads and document clear repro steps.",
      proof: {
        label: "See Jelajah Trip",
        href: "/projects/jelajah-trip",
      },
    },
    {
      icon: <Sparkles className="w-5 h-5 text-blue-600" />,
      title: "Structured Delivery",
      description:
        "I work with small, focused Git branches, clean TypeScript types, and practical accessibility checks before shipping.",
      proof: {
        label: "See AestheticCRM",
        href: "/projects/salon-crm",
      },
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-slate-50/60 border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="About Me"
            title="Focus & How I Work."
            description="How I approach frontend engineering, collaboration, and problem-solving."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Narrative Column (Focus + How I Work without duplicating Hero/Experience) */}
          <ScrollReveal delay={0.1} className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed text-base sm:text-lg">
            <p>
              My focus is building clear, reliable web interfaces using{" "}
              <span className="text-blue-600 font-medium">React, Next.js, TypeScript, and Tailwind CSS</span>.
              I prefer keeping components readable and easy for teammates to extend over clever abstractions.
            </p>
            <p>
              When starting a feature, I map out the user flow and edge cases first: loading states, empty states,
              form validation, and mobile responsiveness. I rely on strict TypeScript types and small pull requests
              to catch issues early before they reach QA.
            </p>
            <p>
              I enjoy working closely with backend engineers, designers, and QA, reading API contracts, verifying
              responses in DevTools, and iterating quickly on feedback.
            </p>
            <p className="text-slate-700 font-medium pt-2">
              Currently seeking a Frontend Developer internship in Indonesia for next semester to contribute
              to production features and learn from an experienced engineering team.
            </p>
          </ScrollReveal>

          {/* Core Focus Areas Column with optional Proof link */}
          <StaggerContainer className="lg:col-span-5 grid grid-cols-1 gap-4" staggerDelay={0.1}>
            {principles.map((item, idx) => (
              <StaggerItem key={idx}>
                <div className="p-5 bg-white border border-slate-200/80 rounded-xl shadow-xs hover:border-blue-200 hover:shadow-md transition-all duration-200 group">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-blue-50 border border-blue-100/60 group-hover:scale-105 transition-transform duration-200">
                      {item.icon}
                    </div>
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-normal pl-11">
                    {item.description}
                  </p>
                  {item.proof && (
                    <div className="pl-11 mt-2.5">
                      <Link
                        href={item.proof.href}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        <span>{item.proof.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};
