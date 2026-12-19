import React from "react";
import Image from "next/image";
import { User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { CONTACT_INFO } from "@/data/portfolio";

interface HeroProps {
  profileImageSrc?: string;
}

export const Hero: React.FC<HeroProps> = ({ profileImageSrc }) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Subtle warm radial glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-gradient-to-br from-[#F5A623]/10 via-fuchsia-500/5 to-transparent blur-3xl opacity-70 animate-hero-blob -z-10"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Minimal Status Line */}
            <div
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-6 animate-hero-item"
              style={{ animationDelay: "0ms" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Open for Internship • Indonesia</span>
            </div>

            {/* Personal Headline matching reference cadence */}
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-zinc-100 leading-[1.14] mb-4">
              Hey, I&apos;m{" "}
              <span className="text-[#F5A623]">Defrian Bagus</span>
              <span className="block mt-1.5 font-semibold text-2xl sm:text-3xl lg:text-[36px] text-zinc-200">
                a frontend developer from Surabaya
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed mb-5 animate-hero-item"
              style={{ animationDelay: "80ms" }}
            >
              Built 8+ LMS features in React integrated with Go APIs during my frontend internship.
            </p>

            {/* Monospace Code Line */}
            <p
              className="font-mono text-xs sm:text-sm text-zinc-400 mb-8 animate-hero-item"
              style={{ animationDelay: "130ms" }}
            >
              <span className="text-emerald-400 font-semibold">#</span>{" "}
              i craft interfaces with{" "}
              <span className="text-zinc-200">react, next.js &amp; typescript</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-4 bg-fuchsia-400 align-middle ml-1.5 animate-cursor-blink"
              />
            </p>

            {/* Clean CTA Pair matching reference */}
            <div
              className="flex flex-wrap items-center gap-6 mb-10 animate-hero-item"
              style={{ animationDelay: "170ms" }}
            >
              <Button href="/#contact" variant="primary" size="md" className="px-6 py-2.5">
                Hire Me
              </Button>
              <a
                href="/cv/Defrian_Bagus_Dewanta_Putra_CV.pdf"
                download
                className="text-sm font-medium text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-4 decoration-fuchsia-400/40 hover:decoration-fuchsia-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
              >
                Download Resume
              </a>
            </div>

            {/* Minimal Connect Row */}
            <div
              className="pt-6 border-t border-[#262938] w-full flex flex-wrap items-center justify-between gap-4 animate-hero-item"
              style={{ animationDelay: "220ms" }}
            >
              <div className="flex items-center gap-4">
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-[#F5A623] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <span className="text-zinc-700">/</span>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-[#F5A623] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <span className="text-xs font-mono text-zinc-500">
                D4 Teknik Informatika • UNAIR
              </span>
            </div>
          </div>

          {/* Right Column: Seamless Monochrome Portrait Cutout */}
          <div
            className="lg:col-span-5 flex justify-center lg:justify-end animate-hero-item"
            style={{ animationDelay: "120ms" }}
          >
            <div className="relative w-64 sm:w-72 lg:w-full max-w-[340px] aspect-[4/5] overflow-hidden">
              {profileImageSrc ? (
                <>
                  {/* Soft studio backlight & subtle rim separation behind cutout */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-4 bottom-8 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.22)_0%,rgba(245,166,35,0.08)_42%,transparent_74%)] blur-2xl"
                  />
                  <Image
                    src={profileImageSrc}
                    alt="Defrian Bagus Dewanta Putra"
                    width={686}
                    height={1024}
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 288px, 340px"
                    className="relative z-10 w-full h-full object-contain object-bottom grayscale contrast-115 brightness-105 drop-shadow-[0_0_18px_rgba(255,255,255,0.18)]"
                  />
                  {/* Smooth bottom fade into dark obsidian canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#0F1016] via-[#0F1016]/50 to-transparent"
                  />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#161822]">
                  <div className="w-14 h-14 rounded-full bg-[#1C1F2B] border border-[#2A2D3D] flex items-center justify-center mb-3">
                    <User className="w-7 h-7 text-zinc-400" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-zinc-200">
                    Defrian Bagus Dewanta Putra
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Frontend Developer</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
