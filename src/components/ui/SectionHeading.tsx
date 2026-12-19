import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  description,
  align = "left",
  className,
}) => {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        isCentered ? "text-center mx-auto items-center" : "text-left",
        className
      )}
    >
      {badge && (
        <p className="font-mono text-xs tracking-widest uppercase text-[#F5A623]/90 mb-2">
          {"// "}
          {badge}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-100">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed",
            isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
