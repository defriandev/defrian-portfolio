import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { CONTACT_INFO } from "@/data/portfolio";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0C11] border-t border-[#262938] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#1E202C]">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Link
              href="/#home"
              className="flex items-center gap-1 text-base font-bold tracking-tight"
            >
              <span className="text-[#F5A623]">Defrian</span>
              <span className="text-zinc-300 font-mono text-xs">.dev</span>
            </Link>
            <p className="text-xs text-zinc-400 mt-1">
              Defrian Bagus Dewanta Putra • Frontend Developer (Open for Internship)
            </p>
          </div>

          {/* Quick Section Links */}
          <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-zinc-400">
            <Link href="/#home" className="hover:text-[#F5A623] transition-colors">Home</Link>
            <Link href="/#about" className="hover:text-[#F5A623] transition-colors">About</Link>
            <Link href="/#skills" className="hover:text-[#F5A623] transition-colors">Skills</Link>
            <Link href="/#projects" className="hover:text-[#F5A623] transition-colors">Projects</Link>
            <Link href="/#experience" className="hover:text-[#F5A623] transition-colors">Timeline</Link>
            <Link href="/#contact" className="hover:text-[#F5A623] transition-colors">Contact</Link>
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2">
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-[#1C1F2B] rounded-lg transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 text-zinc-400 hover:text-[#F5A623] hover:bg-[#1C1F2B] rounded-lg transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <Link
              href="/#home"
              aria-label="Scroll back to top"
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-[#1C1F2B] rounded-lg transition-colors ml-1"
            >
              <ArrowUp className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-2">
          <p>© 2026 Defrian Bagus Dewanta Putra. All rights reserved.</p>
          <p className="font-mono text-[11px] text-zinc-500">
            Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
