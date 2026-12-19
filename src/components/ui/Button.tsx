import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "dark" | "ghost" | "outlineLight";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#C8F36B] text-[#101828] hover:bg-[#B7E554] border border-[#B7E554]/60 font-semibold",
  secondary:
    "bg-white text-[#101828] hover:bg-[#F6F7F2] border border-[#E4E7EC] font-medium",
  dark:
    "bg-[#101828] text-white hover:bg-[#1D2939] border border-[#101828] font-medium",
  ghost:
    "bg-transparent text-[#101828] hover:bg-[#101828]/5 border border-transparent font-medium",
  outlineLight:
    "bg-transparent text-white hover:bg-white/10 border border-white/25 font-medium",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm rounded-[10px]",
  md: "h-12 px-5 text-sm rounded-[12px]",
  lg: "h-12 px-6 text-base rounded-[12px]",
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
    "inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7167E8] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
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
