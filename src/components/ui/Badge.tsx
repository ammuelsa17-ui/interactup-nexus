import { cn } from "@/lib/utils";
import React from "react";

type BadgeVariant = "lime" | "violet" | "dark" | "light" | "outline" | "upcoming";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  lime: "bg-[#C8F36B] text-[#101828] border border-[#B7E554]",
  violet: "bg-[#7167E8]/15 text-[#544BC7] border border-[#7167E8]/30",
  dark: "bg-[#101828] text-white border border-white/10",
  light: "bg-white text-[#101828] border border-[#E4E7EC]",
  outline: "bg-transparent text-[#667085] border border-[#E4E7EC]",
  upcoming: "bg-[#7167E8]/10 text-[#4F46C5] border border-[#7167E8]/25",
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
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium leading-none tracking-tight whitespace-nowrap",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
