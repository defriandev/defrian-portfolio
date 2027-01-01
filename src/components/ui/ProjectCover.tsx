"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import {
  m,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  project: Project;
  primaryImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  compact?: boolean;
  galleryLabel?: string;
}

const TECH_ICON_MAP: Record<string, string> = {
  React: "/images/skills/react.svg",
  "Next.js": "/images/skills/nextjs.svg",
  TypeScript: "/images/skills/typescript.svg",
  "Tailwind CSS": "/images/skills/tailwindcss.svg",
  JavaScript: "/images/skills/javascript.svg",
  "Framer Motion": "/images/skills/framer-motion.svg",
  Motion: "/images/skills/framer-motion.svg",
  Vite: "/images/skills/vite.svg",
  "React Router": "/images/skills/react-router.svg",
  Zustand: "/images/skills/zustand.svg",
  "Dexie.js": "/images/skills/dexie.svg",
  Supabase: "/images/skills/supabase.svg",
  Zod: "/images/skills/zod.svg",
  Prisma: "/images/skills/postgresql-prisma.svg",
  PostgreSQL: "/images/skills/postgresql-prisma.svg",
  Go: "/images/skills/go.svg",
  "Go (Fiber)": "/images/skills/go.svg",
  Fiber: "/images/skills/go.svg",
  JWT: "/images/skills/jwt.svg",
};

const COVER_THEME: Record<
  string,
  { glow: string; badge: string; dot: string }
> = {
  "studio-web-showcase": {
    glow: "radial-gradient(circle at 75% 30%, rgba(245, 166, 35, 0.28), rgba(59, 130, 246, 0.14) 45%, transparent 75%)",
    badge: "4 Niche Demos • Switcher",
    dot: "bg-[#F5A623]",
  },
  "kalts-chrome": {
    glow: "radial-gradient(circle at 75% 30%, rgba(228, 228, 231, 0.22), rgba(245, 166, 35, 0.14) 45%, transparent 75%)",
    badge: "Monochrome Drop 01",
    dot: "bg-zinc-200",
  },
  "pabrika-one": {
    glow: "radial-gradient(circle at 75% 30%, rgba(37, 99, 235, 0.28), rgba(245, 166, 35, 0.14) 45%, transparent 75%)",
    badge: "ERP • 6-Stage Flow",
    dot: "bg-blue-400",
  },
  "arka-arsitektur": {
    glow: "radial-gradient(circle at 75% 30%, rgba(234, 88, 12, 0.26), rgba(245, 166, 35, 0.14) 45%, transparent 75%)",
    badge: "7 Projects • 4-Step Brief",
    dot: "bg-orange-400",
  },
  kasara: {
    glow: "radial-gradient(circle at 75% 30%, rgba(37, 99, 235, 0.28), rgba(16, 185, 129, 0.16) 45%, transparent 75%)",
    badge: "PWA • AI Receipt Scan",
    dot: "bg-sky-400",
  },
  "po-matahari-trans": {
    glow: "radial-gradient(circle at 75% 30%, rgba(249, 115, 22, 0.26), rgba(245, 166, 35, 0.14) 45%, transparent 75%)",
    badge: "WA Booking • No DP",
    dot: "bg-orange-400",
  },
  "pos-kopiku": {
    glow: "radial-gradient(circle at 75% 30%, rgba(16, 185, 129, 0.24), rgba(245, 166, 35, 0.14) 45%, transparent 75%)",
    badge: "Owner PIN & COGS",
    dot: "bg-emerald-400",
  },
  "salon-crm": {
    glow: "radial-gradient(circle at 75% 30%, rgba(232, 121, 249, 0.22), rgba(245, 166, 35, 0.14) 45%, transparent 75%)",
    badge: "4-Step No-Login Booking",
    dot: "bg-fuchsia-400",
  },
  "jelajah-trip": {
    glow: "radial-gradient(circle at 75% 30%, rgba(20, 184, 166, 0.25), rgba(245, 166, 35, 0.12) 45%, transparent 75%)",
    badge: "Go Fiber + JWT Auth",
    dot: "bg-teal-400",
  },
};

const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.5 };

export const ProjectCover: React.FC<ProjectCoverProps> = ({
  project,
  primaryImage,
  compact = false,
  galleryLabel = "Gallery",
}) => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Normalized pointer coordinates (-0.5 to 0.5) for multi-plane 3D tilt
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothX = useSpring(normX, TILT_SPRING);
  const smoothY = useSpring(normY, TILT_SPRING);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const secondaryX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const secondaryY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-3, 3]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || compact || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  const mainShot = primaryImage || project.screenshots[0];
  const secondaryShot = project.screenshots[1] || mainShot;

  const mainSrc = mainShot?.src || project.fallbackImage;
  const mainAlt = mainShot?.alt || `${project.title} preview`;
  const mainW = mainShot?.width || 1024;
  const mainH = mainShot?.height || 540;

  const theme = COVER_THEME[project.slug] ?? {
    glow: "radial-gradient(circle at 75% 30%, rgba(245, 166, 35, 0.24), transparent 70%)",
    badge: project.role,
    dot: "bg-[#F5A623]",
  };

  const iconItems: { label: string; src: string }[] = [];
  const seenSrc = new Set<string>();
  for (const tech of project.techStack) {
    const src = TECH_ICON_MAP[tech];
    if (src && !seenSrc.has(src)) {
      seenSrc.add(src);
      iconItems.push({ label: tech, src });
    }
    if (iconItems.length >= 4) break;
  }

  if (compact) {
    return (
      <div
        aria-hidden="true"
        className="w-16 h-10 rounded-md bg-[#090B10] border border-[#262938] overflow-hidden relative shrink-0 select-none"
      >
        <div
          className="w-[320px] h-[200px] scale-[0.2] origin-top-left relative overflow-hidden bg-[#090B10]"
          style={{ backgroundImage: theme.glow }}
        >
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10 h-full grid grid-cols-12 items-center p-4 gap-2">
            <div className="col-span-5 pr-1">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#F5A623] mb-1">
                {project.role}
              </p>
              <p className="text-lg font-extrabold tracking-tight text-white uppercase leading-[1.08]">
                {project.title}
              </p>
            </div>
            <div className="col-span-7 relative h-full flex items-center justify-center">
              <div className="w-[94%] -rotate-1">
                <div className="rounded-t-lg border border-white/20 bg-[#161822] p-1">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#0B0C11]">
                    <ProjectImage
                      src={mainSrc}
                      fallbackSrc={project.fallbackImage}
                      alt=""
                      width={mainW}
                      height={mainH}
                      sizes="64px"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="mx-auto w-[106%] -ml-[3%] h-2 rounded-b-md bg-gradient-to-b from-zinc-400 to-zinc-600" />
              </div>
              {secondaryShot && secondaryShot.src !== mainSrc && (
                <div className="absolute -bottom-1 right-0 z-20 w-[48%] rounded-lg border border-white/20 bg-[#12141D] p-1 rotate-2">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#0B0C11]">
                    <ProjectImage
                      src={secondaryShot.src}
                      fallbackSrc={project.fallbackImage}
                      alt=""
                      width={secondaryShot.width}
                      height={secondaryShot.height}
                      sizes="48px"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative aspect-[16/10] w-full rounded-xl bg-[#090B10] border border-[#262938] overflow-hidden group/img select-none"
      style={{ perspective: "900px" }}
    >
      {/* Studio Ambient Gradient & Subtle Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: theme.glow }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Cover Content Grid */}
      <div className="relative z-10 h-full grid grid-cols-12 items-center p-4 sm:p-5 gap-2">
        {/* Left Info Column */}
        <div className="col-span-5 flex flex-col justify-center pr-1">
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-[#F5A623] mb-1">
            {project.role}
          </p>
          <h4 className="text-sm sm:text-lg md:text-xl font-extrabold tracking-tight text-white uppercase leading-[1.08]">
            {project.title}
          </h4>
          <p className="mt-1.5 text-[10px] sm:text-[11px] text-zinc-300/85 leading-snug line-clamp-2">
            {project.tagline}
          </p>

          {iconItems.length > 0 && (
            <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5">
              {iconItems.map((item) => (
                <div
                  key={item.label}
                  title={item.label}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white/95 border border-white/20 p-1 shadow-md flex items-center justify-center"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={20}
                    height={20}
                    unoptimized
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Multi-Plane 3D Device Showcase */}
        <m.div
          style={
            shouldReduceMotion
              ? undefined
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
          className="col-span-7 relative h-full flex items-center justify-center"
        >
          {/* Floating Feature Pill */}
          <m.div
            style={shouldReduceMotion ? undefined : { x: badgeX, y: badgeY }}
            className="absolute top-0 right-0 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#161822]/90 backdrop-blur-md border border-white/15 shadow-lg"
          >
            <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", theme.dot)} />
            <span className="text-[9px] sm:text-[10px] font-mono text-zinc-100 whitespace-nowrap">
              {theme.badge}
            </span>
          </m.div>

          {/* Primary Laptop Frame */}
          <div className="relative w-[94%] -rotate-1 group-hover/img:rotate-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <div className="rounded-t-lg border border-white/15 bg-[#161822] p-1 shadow-2xl">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#0B0C11]">
                <ProjectImage
                  src={mainSrc}
                  fallbackSrc={project.fallbackImage}
                  alt={mainAlt}
                  width={mainW}
                  height={mainH}
                  quality={95}
                  sizes="(max-width: 1024px) 90vw, 760px"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="mx-auto w-[106%] -ml-[3%] h-2 rounded-b-md bg-gradient-to-b from-zinc-400 to-zinc-600 shadow-md flex justify-center">
              <span className="w-8 h-0.5 bg-zinc-800/70 rounded-b" />
            </div>
          </div>

          {/* Overlapping Secondary Screen Card with independent depth parallax */}
          {secondaryShot && secondaryShot.src !== mainSrc && (
            <m.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { x: secondaryX, y: secondaryY }
              }
              className="hidden sm:block absolute -bottom-1 right-0 z-20 w-[48%] rounded-lg border border-white/20 bg-[#12141D] p-1 shadow-2xl rotate-2 group-hover/img:rotate-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#0B0C11]">
                <ProjectImage
                  src={secondaryShot.src}
                  fallbackSrc={project.fallbackImage}
                  alt={secondaryShot.alt}
                  width={secondaryShot.width}
                  height={secondaryShot.height}
                  quality={95}
                  sizes="(max-width: 1024px) 50vw, 420px"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </m.div>
          )}
        </m.div>
      </div>

      {/* Expand to Full Case Study / Gallery */}
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Open full case study for ${project.title}`}
        className="absolute bottom-3 left-3 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#161822]/90 backdrop-blur-md border border-white/15 text-[10px] font-mono text-zinc-200 hover:bg-[#F5A623] hover:text-slate-950 hover:border-[#F5A623] transition-all shadow-lg"
      >
        <Maximize2 className="w-3 h-3" aria-hidden="true" />
        <span>{galleryLabel}</span>
      </Link>
    </div>
  );
};
