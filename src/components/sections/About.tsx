"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Check, Copy, Mail, User } from "lucide-react";
import {
  m,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { CONTACT_INFO } from "@/data/portfolio";
import { LangFade } from "@/components/motion/LangFade";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { Reveal } from "@/components/motion/Primitives";

interface AboutProps {
  profileImageSrc?: string;
}

const PIXEL_PATTERN = [
  0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 0, 1,
  1, 2, 3, 1, 0, 2, 1, 2, 3, 1, 2, 0,
  0, 1, 2, 3, 2, 1, 0, 1, 2, 2, 1, 1,
  1, 0, 1, 2, 3, 1, 2, 0, 1, 3, 2, 0,
  2, 1, 0, 1, 2, 2, 3, 1, 0, 2, 1, 2,
  1, 3, 2, 0, 1, 1, 2, 2, 1, 0, 2, 1,
  0, 1, 2, 2, 1, 0, 1, 3, 2, 1, 1, 0,
  1, 2, 0, 1, 2, 3, 1, 0, 2, 2, 0, 1,
];

const EASE_SILK = [0.16, 1, 0.3, 1] as const;
const DEPTH_SPRING = { stiffness: 190, damping: 22, mass: 0.5 };

export const About: React.FC<AboutProps> = ({ profileImageSrc }) => {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].about;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothX = useSpring(normX, DEPTH_SPRING);
  const smoothY = useSpring(normY, DEPTH_SPRING);

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);
  const gridX = useTransform(smoothX, [-0.5, 0.5], [3, -3]);
  const gridY = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  const handleCopyEmail = async () => {
    const email = ["defrianbagus1", "gmail.com"].join("@");
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-[var(--bg-secondary)] border-t border-[var(--border-main)] transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column */}
          <Reveal className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[330px] pt-10">
              <div className="absolute top-0 left-0 z-20 flex flex-col items-start pointer-events-none select-none">
                <LangFade>
                  <p className="font-mono text-[11px] leading-snug text-[var(--text-3)] -rotate-6">
                    {copy.noteTop}
                    <br />
                    <span className="text-[var(--accent-text)]">{copy.noteBottom}</span>
                  </p>
                </LangFade>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 44"
                  className="w-12 h-9 text-[var(--text-3)] ml-5 mt-0.5 overflow-visible"
                >
                  <m.path
                    d="M8 2 C 6 22, 22 34, 52 34"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, delay: 0.25, ease: EASE_SILK }}
                  />
                  <m.path
                    d="M46 28 L 54 34 L 46 39"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.25, delay: 0.78, ease: EASE_SILK }}
                  />
                </svg>
              </div>

              {/* 2-Plane Parallax Pixel-Grid Card */}
              <m.div
                ref={cardRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="relative rounded-2xl bg-[var(--surface-1)] border border-[var(--border-main)] hover:border-[#F5A623]/40 pt-8 px-4 pb-0 overflow-hidden shadow-xl transition-colors duration-300"
              >
                <m.div
                  aria-hidden="true"
                  style={shouldReduceMotion ? undefined : { x: gridX, y: gridY }}
                  className="absolute inset-0 p-3 grid grid-cols-12 gap-1.5 opacity-55 pointer-events-none"
                >
                  {PIXEL_PATTERN.map((level, idx) => {
                    const col = idx % 12;
                    const row = Math.floor(idx / 12);
                    return (
                      <m.span
                        key={idx}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0.12, scale: 0.7 }
                        }
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{
                          duration: 0.3,
                          delay: col * 0.022 + row * 0.028,
                          ease: EASE_SILK,
                        }}
                        className={
                          level === 3
                            ? "rounded-[3px] bg-[#F5A623]/55 aspect-square"
                            : level === 2
                              ? "rounded-[3px] bg-[#F5A623]/30 aspect-square"
                              : level === 1
                                ? "rounded-[3px] bg-[#F5A623]/14 aspect-square"
                                : "rounded-[3px] bg-[var(--surface-muted)] aspect-square"
                        }
                      />
                    );
                  })}
                </m.div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)]/85 via-transparent to-transparent z-10"
                />

                {profileImageSrc ? (
                  <m.div
                    style={
                      shouldReduceMotion
                        ? undefined
                        : { x: portraitX, y: portraitY }
                    }
                    className="relative z-10 aspect-[4/5] w-full flex items-end justify-center"
                  >
                    <Image
                      src={profileImageSrc}
                      alt="Defrian Bagus Dewanta Putra"
                      width={686}
                      height={1024}
                      unoptimized
                      sizes="(max-width: 1024px) 320px, 330px"
                      className="w-full h-full object-contain object-bottom drop-shadow-[0_8px_18px_rgba(0,0,0,0.28)]"
                    />
                  </m.div>
                ) : (
                  <div className="relative z-10 aspect-[4/5] flex flex-col items-center justify-center text-center">
                    <User className="w-10 h-10 text-[var(--text-4)] mb-2" />
                    <span className="text-xs text-[var(--text-3)]">Defrian Bagus</span>
                  </div>
                )}
              </m.div>
            </div>
          </Reveal>

          {/* Right Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <LangFade>
              <p className="font-mono text-xs tracking-wider text-[var(--accent-text)] mb-2">
                {copy.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-1)] leading-tight mb-6">
                {copy.titleLine1}
                <br />
                {copy.titleLine2}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[var(--text-3)] leading-relaxed">
                {copy.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </LangFade>

            {/* Find me on row */}
            <div className="mt-8 pt-6 border-t border-[var(--border-main)] flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono text-[var(--text-4)] mr-1">
                {copy.findMeOn}
              </span>

              <m.a
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-[var(--surface-1)] border border-[var(--border-main)] hover:border-[#F5A623]/60 text-[var(--text-2)] hover:text-[var(--accent-text)] flex items-center justify-center transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </m.a>

              <m.a
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-[var(--surface-1)] border border-[var(--border-main)] hover:border-[#F5A623]/60 text-[var(--text-2)] hover:text-[var(--accent-text)] flex items-center justify-center transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </m.a>

              <m.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--surface-1)] border border-[var(--border-main)] hover:border-[#F5A623]/60 text-xs font-mono text-[var(--text-2)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copiedEmail ? copy.emailCopied : CONTACT_INFO.githubHandle}</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[var(--text-4)]" aria-hidden="true" />
                )}
              </m.button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
