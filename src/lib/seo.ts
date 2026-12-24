import type { Metadata } from "next";

/**
 * Returns the validated public site URL from `NEXT_PUBLIC_SITE_URL` if configured,
 * or `undefined` when unset so unapproved preview/localhost domains are never emitted
 * in canonical URLs or `metadataBase`.
 */
export function getConfiguredSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return undefined;
    }
    return parsed.origin;
  } catch {
    return undefined;
  }
}

/**
 * Builds per-route `Metadata` with a route-specific `alternates.canonical` path
 * whenever `NEXT_PUBLIC_SITE_URL` is configured. Never hardcodes `/` on the root
 * layout so child routes never inherit the homepage canonical URL.
 */
export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title?: Metadata["title"];
  description?: string;
  path: string;
}): Metadata {
  const siteUrl = getConfiguredSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(siteUrl ? { alternates: { canonical: normalizedPath } } : {}),
  };
}
