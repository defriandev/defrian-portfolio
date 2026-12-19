"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { m, useScroll } from "motion/react";
import { NavItem } from "@/types";
import { cn } from "@/lib/utils";

const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Timeline", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sectionIds = ["home", ...NAV_ITEMS.map((item) => item.href.replace(/^\/?#/, ""))];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#0F1016]/88 backdrop-blur-md border-b border-[#262938] py-3.5"
          : "bg-transparent py-5"
      )}
    >
      {/* Thin top scroll-progress bar */}
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#F5A623] z-50 pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Minimalist Brand */}
          <Link
            href="/#home"
            className="group flex items-center gap-1 text-base sm:text-lg font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
          >
            <span className="text-[#F5A623] group-hover:text-[#FBBF24] transition-colors">
              Defrian
            </span>
            <span className="text-zinc-300 font-mono text-sm">.dev</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace(/^\/?#/, "");
              const isActive = activeSection === sectionId;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]",
                    isActive
                      ? "text-[#F5A623]"
                      : "text-zinc-400 hover:text-zinc-100"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <m.span
                      layoutId="activeNavUnderline"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                      className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#F5A623]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-zinc-100 hover:bg-[#1C1F2B] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F5A623] transition-transform active:scale-[0.98] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="md:hidden mt-3 pt-3 pb-4 px-2 bg-[#161822]/98 backdrop-blur-lg border border-[#262938] rounded-xl shadow-2xl">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace(/^\/?#/, "");
                const isActive = activeSection === sectionId;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "px-4 py-2.5 text-sm font-medium rounded-lg transition-colors",
                      isActive
                        ? "text-[#F5A623] bg-[#F5A623]/10"
                        : "text-zinc-300 hover:bg-[#1C1F2B] hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-2 mt-2 border-t border-[#262938] px-2">
                <Link
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-sm font-semibold px-4 py-2.5 bg-[#F5A623] text-slate-950 rounded-lg hover:bg-[#FBBF24] transition-colors active:scale-[0.98]"
                >
                  Hire Me
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
