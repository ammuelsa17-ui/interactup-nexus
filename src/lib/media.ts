import manifest from "@/data/available-assets.json";

export type MediaOrientation = "portrait" | "square" | "landscape";

export interface OfficialImageMeta {
  width: number;
  height: number;
  orientation: MediaOrientation;
}

export interface ResolvedOfficialImage {
  src: string;
  meta: OfficialImageMeta | null;
}

interface AvailableAssetsManifest {
  logo: string | null;
  images: Record<string, string>;
  imageMeta?: Record<string, OfficialImageMeta>;
  videos: Record<string, string>;
}

const available = manifest as AvailableAssetsManifest;

/**
 * Strip file extension so both `/images/interactup/hero/hero-main` and
 * `/images/interactup/hero/hero-main.png` resolve to whichever supported
 * format (`.svg`, `.webp`, `.png`, `.jpg`, `.jpeg`) the owner places on disk.
 */
function stripExtension(p: string): string {
  return p.replace(/\.(svg|webp|png|jpe?g|mp4|webm)$/i, "");
}

export function getAvailableLogoSrc(): string | null {
  return available.logo ?? null;
}

export function resolveOfficialImageEntry(
  primary?: string,
  fallback?: string
): ResolvedOfficialImage | null {
  const candidates = [primary, fallback].filter(
    (c): c is string => typeof c === "string" && c.length > 0
  );
  for (const candidate of candidates) {
    const src = available.images[stripExtension(candidate)];
    if (src) {
      return {
        src,
        meta: available.imageMeta?.[src] ?? null,
      };
    }
  }
  return null;
}

export function resolveOfficialImage(
  primary?: string,
  fallback?: string
): string | null {
  return resolveOfficialImageEntry(primary, fallback)?.src ?? null;
}

export function resolveOfficialVideo(
  primary?: string,
  fallback?: string
): string | null {
  if (primary) {
    const match = available.videos[stripExtension(primary)];
    if (match) return match;
  }
  if (fallback) {
    const match = available.videos[stripExtension(fallback)];
    if (match) return match;
  }
  return null;
}

/**
 * Centralised, extension-agnostic asset path registry for InteractUp Concept C.
 * Place matching files inside `public/...` (see `ASSET_GUIDE.md`), then run
 * `npm run sync-assets` (or `npm run dev` / `npm run build`).
 */
export const OFFICIAL_MEDIA_PATHS = {
  hero: {
    main: "/images/interactup/hero/hero-main",
  },
  initiatives: {
    inspiretalkSpeaking: "/images/interactup/initiatives/inspiretalk-speaking",
    mindNutrients: "/images/interactup/initiatives/mind-nutrients",
    liveProjectsAudits: "/images/interactup/initiatives/live-projects-audits",
    startupBlueprint: "/images/interactup/initiatives/startup-blueprint",
    pillarSoftSkills: "/images/interactup/initiatives/pillar-soft-skills",
    pillarCareers: "/images/interactup/initiatives/pillar-careers",
    pillarEntrepreneurship:
      "/images/interactup/initiatives/pillar-entrepreneurship",
    pillarCommunityGlobal:
      "/images/interactup/initiatives/pillar-community-global",
  },
  events: {
    photoBySlug: (slug: string) => `/images/interactup/events/${slug}`,
    videoBySlug: (slug: string) => `/videos/interactup/${slug}`,
  },
  immersion: {
    cohortPhoto: "/images/interactup/immersion/immersion-cohort",
    overviewVideo: "/videos/interactup/immersion-overview",
  },
  partnerships: {
    collegeChapter: "/images/interactup/partnerships/college-chapter",
    corporateCollaboration:
      "/images/interactup/partnerships/corporate-collaboration",
  },
} as const;
