import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  target?: string;
  rel?: string;
  download?: boolean | string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  icon,
  iconPosition = "left",
  fullWidth = false,
  target,
  rel,
  download,
  disabled,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] disabled:opacity-50 disabled:pointer-events-none cursor-pointer active:scale-[0.98] will-change-transform";

  const variants = {
    primary:
      "bg-[#F5A623] text-slate-950 hover:bg-[#FBBF24] active:bg-[#D97706] shadow-sm shadow-amber-500/15",
    secondary:
      "bg-[var(--surface-3)] text-[var(--text-1)] hover:opacity-90 border border-[var(--border-strong)]",
    outline:
      "bg-[var(--surface-1)] text-[var(--text-1)] border border-[var(--border-strong)] hover:border-[#F5A623]/60",
    ghost: "text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-3)]",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2.5 gap-2",
    lg: "text-sm sm:text-base px-6 py-3 gap-2.5",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = cn(baseStyles, variants[variant], sizes[size], widthClass, className);

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="inline-flex shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("//");
    const isSpecial = isExternal || href.startsWith("mailto:") || href.startsWith("tel:") || Boolean(download);

    if (isSpecial) {
      return (
        <a
          href={href}
          className={combinedClasses}
          target={target || (isExternal ? "_blank" : undefined)}
          rel={rel || (isExternal ? "noopener noreferrer" : undefined)}
          download={download}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={combinedClasses}
        target={target}
        rel={rel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} disabled={disabled} {...props}>
      {content}
    </button>
  );
};
