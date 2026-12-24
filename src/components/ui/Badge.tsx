import { cn } from "@/lib/utils";
import React from "react";

type BadgeVariant = "teal" | "navy" | "dark" | "light" | "outline" | "amber" | "lime" | "violet" | "upcoming";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  teal: "bg-[#EAF0EC] text-[#1A3C34] border border-[#1A3C34]/20",
  navy: "bg-[#1A3C34] text-white border border-[#1A3C34]",
  dark: "bg-[#F7EFE1] text-[#8C5C14] border border-[#C98A2E]/35",
  light: "bg-white text-[#1A3C34] border border-[#E2DDD3]",
  outline: "bg-transparent text-[#525B56] border border-[#C9C3B6]",
  amber: "bg-[#F7EFE1] text-[#8C5C14] border border-[#C98A2E]/40",
  // Legacy semantic aliases mapped cleanly to Forest / Ochre / Cream palette
  lime: "bg-[#EAF0EC] text-[#1A3C34] border border-[#1A3C34]/25",
  violet: "bg-[#F1EDE4] text-[#1C1E1C] border border-[#C9C3B6]",
  upcoming: "bg-[#F7EFE1] text-[#8C5C14] border border-[#C98A2E]/40",
};

export function Badge({
  variant = "light",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] leading-none whitespace-nowrap",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
