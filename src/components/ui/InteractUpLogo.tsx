"use client";

import { useState } from "react";
import { OFFICIAL_LOGO_CONFIG } from "@/lib/constants";
import { getAvailableLogoSrc } from "@/lib/media";
import { cn } from "@/lib/utils";

interface InteractUpLogoProps {
  variant?: "header" | "footer";
  className?: string;
}

/**
 * Renders the unaltered official InteractUp logo file once placed in
 * `public/logo/interactup-logo.svg` or `public/logo/interactup-logo.png`
 * (or explicitly configured via `OFFICIAL_LOGO_CONFIG.src`).
 *
 * Preserves natural aspect ratio (`w-auto`, `object-contain`), never crops,
 * recolours, or distorts the mark, and falls back gracefully if missing or unreadable.
 */
export function InteractUpLogo({
  variant = "header",
  className,
}: InteractUpLogoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = OFFICIAL_LOGO_CONFIG.src ?? getAvailableLogoSrc();
  const activeSrc = resolvedSrc && failedSrc !== resolvedSrc ? resolvedSrc : null;

  if (activeSrc) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center",
          variant === "footer" && "rounded bg-white px-3 py-2",
          className
        )}
      >
        <img
          src={activeSrc}
          alt={OFFICIAL_LOGO_CONFIG.alt}
          onError={() => setFailedSrc(activeSrc)}
          className={cn(
            "block w-auto max-w-[190px] object-contain",
            variant === "header" ? "h-12" : "h-14"
          )}
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex shrink-0 flex-col rounded border border-dashed border-[#C9C3B6] leading-none transition-colors",
        variant === "header"
          ? "bg-[#F8F6F1] px-3 py-1.5 hover:border-[#8C5C14]"
          : "bg-white px-3.5 py-2",
        className
      )}
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1C1E1C]">
        Original Logo Slot
      </span>
      <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.1em] text-[#525B56]">
        {variant === "header"
          ? "PNG / SVG Pending"
          : "White Plate · PNG / SVG Pending"}
      </span>
    </span>
  );
}
