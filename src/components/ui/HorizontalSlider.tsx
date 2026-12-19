"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HorizontalSliderProps {
  header?: React.ReactNode;
  subHeader?: React.ReactNode;
  children: React.ReactNode;
  trackClassName?: string;
  scrollKey?: string;
  ariaLabel?: string;
}

export const HorizontalSlider: React.FC<HorizontalSliderProps> = ({
  header,
  subHeader,
  children,
  trackClassName,
  scrollKey,
  ariaLabel = "Horizontal content slider",
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    const id = requestAnimationFrame(updateScrollState);
    return () => cancelAnimationFrame(id);
  }, [scrollKey, updateScrollState]);

  const handleScrollBy = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 280);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="overflow-visible">
      {header && <div className="mb-8">{header}</div>}
      {subHeader && <div className="mb-6">{subHeader}</div>}

      {/* Track wrapper with side-centered Prev / Next navigation buttons */}
      <div className="relative group overflow-visible">
        <button
          type="button"
          onClick={() => handleScrollBy("prev")}
          disabled={!canScrollLeft}
          aria-label="Scroll previous"
          className={cn(
            "hidden md:flex w-10 h-10 md:w-11 md:h-11 rounded-full items-center justify-center bg-[#161822]/95 backdrop-blur-sm border border-[#2A2D3D] text-zinc-200 shadow-lg hover:bg-[#F5A623] hover:text-slate-950 hover:border-[#F5A623] transition-all cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] absolute left-2 md:-left-5 top-1/2 -translate-y-1/2 z-20",
            !canScrollLeft && "opacity-0 pointer-events-none"
          )}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <div
          ref={trackRef}
          role="region"
          aria-label={ariaLabel}
          className={cn(
            "overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2",
            trackClassName
          )}
        >
          {children}
        </div>

        <button
          type="button"
          onClick={() => handleScrollBy("next")}
          disabled={!canScrollRight}
          aria-label="Scroll next"
          className={cn(
            "hidden md:flex w-10 h-10 md:w-11 md:h-11 rounded-full items-center justify-center bg-[#161822]/95 backdrop-blur-sm border border-[#2A2D3D] text-zinc-200 shadow-lg hover:bg-[#F5A623] hover:text-slate-950 hover:border-[#F5A623] transition-all cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] absolute right-2 md:-right-5 top-1/2 -translate-y-1/2 z-20",
            !canScrollRight && "opacity-0 pointer-events-none"
          )}
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
