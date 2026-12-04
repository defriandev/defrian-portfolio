import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code2, Compass, Layout, Sparkles, ArrowUpRight, User } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Primitives";

interface FocusProof {
  label: string;
  href: string;
}

interface FocusPrinciple {
  icon: React.ReactNode;
  title: string;
  description: string;
  proofs?: FocusProof[];
}

interface AboutProps {
  profileImageSrc?: string;
}

export const About: React.FC<AboutProps> = ({ profileImageSrc }) => {
  const principles: FocusPrinciple[] = [
    {
      icon: <Layout className="w-5 h-5 text-blue-600" />,
      title: "Component Architecture",
      description:
        "I break multi-step flows and complex screens into small, typed React components with clear props and predictable state.",
      proofs: [
        {
          label: "See Studio Web Showcase",
          href: "/projects/studio-web-showcase",
        },
        {
          label: "See KALT.CHROME",
          href: "/projects/kalts-chrome",
        },
      ],
    },
    {
      icon: <Code2 className="w-5 h-5 text-blue-600" />,
      title: "API & State Boundaries",
      description:
        "I separate UI rendering from API fetching, schema validation, and local browser state so forms and tables stay responsive.",
      proofs: [
        {
          label: "See POS-KOPIKU",
          href: "/projects/pos-kopiku",
        },
      ],
    },
    {
      icon: <Compass className="w-5 h-5 text-blue-600" />,
      title: "Cross-Layer Debugging",
      description:
        "When a UI bug points to backend responses or database constraints, I trace network payloads and document clear repro steps.",
      proofs: [
        {
          label: "See Jelajah Trip",
          href: "/projects/jelajah-trip",
        },
      ],
    },
    {
      icon: <Sparkles className="w-5 h-5 text-blue-600" />,
      title: "Structured Delivery",
      description:
        "I work with small, focused Git branches, clean TypeScript types, and practical accessibility checks before shipping.",
      proofs: [
        {
          label: "See AestheticCRM",
          href: "/projects/salon-crm",
        },
      ],
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-slate-50/60 border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="About Me"
            title="Focus & How I Work."
            description="How I approach frontend engineering, collaboration, and problem-solving."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Narrative Column (Focus + How I Work without duplicating Hero/Experience) */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed text-base sm:text-lg">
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
          </Reveal>

          {/* Profile Photo Slot */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-sm mx-auto w-full rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-xs">
              {profileImageSrc ? (
                <Image
                  src={profileImageSrc}
                  alt="Defrian Bagus Dewanta Putra"
                  width={480}
                  height={600}
                  sizes="(max-width: 1024px) 100vw, 380px"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50/70">
                  <div className="w-14 h-14 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-3">
                    <User className="w-7 h-7 text-slate-400" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">
                    Defrian Bagus Dewanta Putra
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Frontend Developer
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Core Focus Areas Grid below Narrative + Photo */}
        <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4" staggerDelay={0.07}>
          {principles.map((item, idx) => (
            <StaggerItem key={idx} className="flex">
              <div className="w-full p-5 bg-white border border-slate-200/80 rounded-xl shadow-xs hover:border-blue-200 hover:shadow-md transition-all duration-200 group flex flex-col justify-between">
                <div>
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
                </div>
                {item.proofs && item.proofs.length > 0 && (
                  <div className="pl-11 mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    {item.proofs.map((proof) => (
                      <Link
                        key={proof.href}
                        href={proof.href}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        <span>{proof.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};
