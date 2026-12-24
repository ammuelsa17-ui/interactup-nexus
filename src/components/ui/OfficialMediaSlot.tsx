"use client";

import { useState } from "react";
import { ImageIcon, Play } from "lucide-react";
import {
  resolveOfficialImage,
  resolveOfficialImageEntry,
  resolveOfficialVideo,
} from "@/lib/media";
import { cn } from "@/lib/utils";

interface OfficialMediaSlotProps {
  kind: "photo" | "video";
  label: string;
  caption?: string;
  alt?: string;
  /** Asset base path under `public/` (with or without extension). */
  src?: string;
  /** Optional fallback asset base path if `src` has not been supplied yet. */
  fallbackSrc?: string;
  /** Optional poster image base path for video slots. */
  posterSrc?: string;
  /** Optional bespoke editorial visual rendered when the asset is absent. */
  fallbackVisual?: React.ReactNode;
  /** Fallback aspect ratio used for placeholders & landscape media. */
  aspect?: "16/9" | "4/3" | "4/5" | "1/1";
  /** Override fit mode. By default, portrait/square posters use `contain` and landscape photos use `cover`. */
  fit?: "auto" | "cover" | "contain";
  /** Adapt frame ratio automatically to the asset's real width/height. */
  adaptOrientation?: boolean;
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

/**
 * Orientation-aware editorial media slot for InteractUp Concept C.
 *
 * - Real approved assets placed in `public/` automatically display at their
 *   natural orientation (portrait/square posters with `object-contain`,
 *   landscape photos with `object-cover`).
 * - When no asset is present, renders `fallbackVisual` (or a clean,
 *   visitor-facing neutral visual — never exposing developer/editor instructions).
 */
export function OfficialMediaSlot({
  kind,
  label,
  caption,
  alt,
  src,
  fallbackSrc,
  posterSrc,
  fallbackVisual,
  aspect = "16/9",
  fit = "auto",
  adaptOrientation = true,
  tone = "light",
  compact = false,
  className,
}: OfficialMediaSlotProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const imageEntry =
    kind === "photo" ? resolveOfficialImageEntry(src, fallbackSrc) : null;
  const resolvedVideo =
    kind === "video" ? resolveOfficialVideo(src, fallbackSrc) : null;
  const resolvedPoster =
    kind === "video" ? resolveOfficialImage(posterSrc) : null;

  const resolvedMedia = kind === "video" ? resolvedVideo : imageEntry?.src ?? null;
  const activeMedia =
    resolvedMedia && failedSrc !== resolvedMedia ? resolvedMedia : null;

  const Icon = kind === "video" ? Play : ImageIcon;
  const fallbackAspectClass =
    aspect === "4/5"
      ? "aspect-[4/3] lg:aspect-[4/5]"
      : aspect === "4/3"
        ? "aspect-[4/3]"
        : aspect === "1/1"
          ? "aspect-square"
          : "aspect-[16/9]";

  if (activeMedia && kind === "photo") {
    const meta = imageEntry?.meta ?? null;
    const orientation = meta?.orientation ?? "landscape";
    const isPosterLike = orientation === "portrait" || orientation === "square";
    const effectiveFit =
      fit === "auto" ? (isPosterLike ? "contain" : "cover") : fit;

    const naturalStyle =
      adaptOrientation && meta && isPosterLike
        ? {
            aspectRatio:
              orientation === "square"
                ? "1 / 1"
                : `${meta.width} / ${meta.height}`,
          }
        : undefined;

    return (
      <figure
        style={naturalStyle}
        className={cn(
          "relative w-full min-w-0 overflow-hidden rounded border",
          tone === "dark"
            ? "border-[#122B25] bg-[#122B25]"
            : "border-[#E2DDD3] bg-[#F8F6F1]",
          !naturalStyle && fallbackAspectClass,
          className
        )}
      >
        <img
          src={activeMedia}
          alt={alt ?? label}
          width={meta?.width}
          height={meta?.height}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(activeMedia)}
          className={cn(
            "h-full w-full",
            effectiveFit === "contain"
              ? "object-contain"
              : "object-cover object-center"
          )}
        />
      </figure>
    );
  }

  if (activeMedia && kind === "video") {
    return (
      <figure
        className={cn(
          "relative w-full min-w-0 overflow-hidden rounded border border-[#E2DDD3] bg-[#122B25]",
          fallbackAspectClass,
          className
        )}
      >
        <video
          src={activeMedia}
          poster={resolvedPoster ?? undefined}
          controls
          preload="metadata"
          playsInline
          aria-label={alt ?? label}
          onError={() => setFailedSrc(activeMedia)}
          className="h-full w-full object-cover"
        />
      </figure>
    );
  }

  // Bespoke editorial graphic fallback when provided (expands naturally so typography never clips)
  if (fallbackVisual) {
    return (
      <figure
        className={cn(
          "relative w-full min-w-0 overflow-hidden rounded-[4px]",
          compact ? fallbackAspectClass : "min-h-[220px]",
          className
        )}
      >
        {fallbackVisual}
      </figure>
    );
  }

  // Calm, minimal visitor-facing neutral card (no editor instructions)
  return (
    <figure
      className={cn(
        "flex w-full min-w-0 flex-col items-center justify-center rounded border text-center",
        compact ? "p-3" : "p-6",
        fallbackAspectClass,
        tone === "dark"
          ? "border-[#122B25] bg-[#1A3C34] bg-editorial-dark text-[#D9E2DC]"
          : "border-[#E2DDD3] bg-[#F8F6F1] text-[#525B56]",
        className
      )}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-full border",
          compact ? "h-8 w-8" : "h-10 w-10",
          tone === "dark"
            ? "border-[#D8B26E]/45 bg-[#122B25] text-[#D8B26E]"
            : "border-[#E2DDD3] bg-white text-[#8C5C14]"
        )}
      >
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      </span>

      {!compact && (
        <>
          <figcaption
            className={cn(
              "mt-3 max-w-xs font-serif text-sm font-semibold",
              tone === "dark" ? "text-white" : "text-[#1A3C34]"
            )}
          >
            {label}
          </figcaption>

          {caption && (
            <p
              className={cn(
                "mt-1.5 max-w-xs text-xs leading-relaxed",
                tone === "dark" ? "text-[#C6D2CA]" : "text-[#525B56]"
              )}
            >
              {caption}
            </p>
          )}
        </>
      )}
    </figure>
  );
}
