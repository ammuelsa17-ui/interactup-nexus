import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "dark" | "ghost" | "outlineLight" | "teal";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1A3C34] text-white hover:bg-[#142F29] border border-[#1A3C34] font-semibold",
  teal:
    "bg-[#1A3C34] text-white hover:bg-[#142F29] border border-[#1A3C34] font-semibold",
  dark:
    "bg-[#1C1E1C] text-white hover:bg-[#1A3C34] border border-[#1C1E1C] font-semibold",
  secondary:
    "bg-white text-[#1A3C34] hover:bg-[#F8F6F1] border border-[#C9C3B6] font-medium",
  ghost:
    "bg-transparent text-[#1A3C34] hover:bg-[#1A3C34]/5 border border-transparent font-medium",
  outlineLight:
    "bg-transparent text-white hover:bg-white/10 border border-white/35 font-medium",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm rounded-md",
  md: "h-11 px-5 text-sm rounded-md",
  lg: "h-12 px-6 text-sm sm:text-[15px] rounded-md",
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C14] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
