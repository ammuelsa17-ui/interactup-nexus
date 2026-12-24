"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { InteractUpLogo } from "@/components/ui/InteractUpLogo";
import { cn } from "@/lib/utils";
import { OFFICIAL_LINKS } from "@/lib/constants";

const PRIMARY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Initiatives" },
  { href: "/colleges", label: "Colleges" },
  { href: "/partners", label: "Partners" },
  { href: "/events", label: "Events" },
  { href: "/impact", label: "Impact" },
];

const EXPLORE_HUBS = [
  { href: "/explore", label: "Opportunity Explorer" },
  { href: "/experience-lab", label: "Experience Lab" },
  { href: "/launchpad", label: "Startup & Learning Hub" },
  { href: "/community", label: "Community Showcase" },
];

const EXPLORE_MORE = [
  { href: "/immersion", label: "University Immersion" },
  { href: "/leadership", label: "Leadership & Governance" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setExploreOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handlePointerDown(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setExploreOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setExploreOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#E2DDD3] bg-white">
        {/* Crisp Forest top editorial hairline */}
        <div className="h-[3px] w-full bg-[#1A3C34]" aria-hidden="true" />

        <Container className="flex h-[72px] items-center justify-between gap-4">
          {/* Original logo slot — place unaltered public/logo/interactup-logo.png (or .svg) here */}
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C14]"
            aria-label="InteractUp Home"
          >
            <InteractUpLogo variant="header" />
          </Link>

          {/* Primary Single-Row Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {PRIMARY_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-2 text-[13px] font-medium transition-colors duration-150",
                    active
                      ? "font-semibold text-[#1A3C34]"
                      : "text-[#525B56] hover:text-[#1A3C34]"
                  )}
                >
                  {link.label}
                  {active && (
                    <span
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-[#C98A2E]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Compact Explore Dropdown + Partner With Us CTA */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setExploreOpen((prev) => !prev)}
                aria-expanded={exploreOpen}
                aria-haspopup="menu"
                aria-controls="header-explore-menu"
                className={cn(
                  "inline-flex h-10 items-center gap-1.5 rounded-md border px-3.5 text-[13px] font-semibold transition-colors",
                  exploreOpen
                    ? "border-[#C98A2E] bg-[#F7EFE1] text-[#1A3C34]"
                    : "border-[#C9C3B6] bg-[#F8F6F1] text-[#1A3C34] hover:border-[#C98A2E]"
                )}
              >
                Explore
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-150",
                    exploreOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              {exploreOpen && (
                <div
                  id="header-explore-menu"
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 rounded-lg border border-[#C9C3B6] bg-white p-2 shadow-lg"
                >
                  <p className="px-3 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8C5C14]">
                    Interactive Hubs &amp; Tools
                  </p>
                  {EXPLORE_HUBS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setExploreOpen(false)}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-[#1C1E1C] transition-colors hover:bg-[#F8F6F1] hover:text-[#1A3C34]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#666F69]" />
                    </Link>
                  ))}

                  <div className="my-1.5 border-t border-[#E2DDD3]" />

                  <p className="px-3 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8C5C14]">
                    More &amp; Official Links
                  </p>
                  {EXPLORE_MORE.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setExploreOpen(false)}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-[#1C1E1C] transition-colors hover:bg-[#F8F6F1] hover:text-[#1A3C34]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#666F69]" />
                    </Link>
                  ))}

                  <a
                    href={OFFICIAL_LINKS.speakerBooth}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setExploreOpen(false)}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-[#1C1E1C] transition-colors hover:bg-[#F8F6F1] hover:text-[#1A3C34]"
                  >
                    <span>Speaker Booth</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#666F69]" />
                  </a>

                  <a
                    href={OFFICIAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setExploreOpen(false)}
                    className="mt-1 flex items-center justify-between rounded-md bg-[#F7EFE1] px-3 py-2 text-[13px] font-semibold text-[#8C5C14] transition-colors hover:bg-[#EAF0EC] hover:text-[#1A3C34]"
                  >
                    <span>Join Official Community</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            <Button href="/contact" variant="primary" size="sm">
              Partner With Us
            </Button>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#C9C3B6] bg-white px-3 text-xs font-semibold text-[#1A3C34] transition-colors hover:bg-[#F8F6F1] lg:hidden"
          >
            {mobileOpen ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                Close
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" aria-hidden="true" />
                Menu
              </>
            )}
          </button>
        </Container>
      </header>

      {/* Mobile Drawer — light warm linen canvas outside <header> to prevent fixed clipping */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[75px] bottom-0 z-50 overflow-y-auto border-t border-[#E2DDD3] bg-[#F8F6F1] lg:hidden">
          <Container className="flex flex-col py-3 pb-6">
            <nav aria-label="Mobile primary navigation" className="divide-y divide-[#E2DDD3]">
              {PRIMARY_LINKS.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[42px] items-center justify-between px-2 text-sm font-semibold transition-colors",
                      active
                        ? "border-l-2 border-[#C98A2E] pl-3 text-[#1A3C34]"
                        : "text-[#1C1E1C] hover:text-[#1A3C34]"
                    )}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#666F69]" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3 border-t border-[#C9C3B6] pt-3">
              <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8C5C14]">
                Explore Hubs &amp; Tools
              </p>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {[...EXPLORE_HUBS, ...EXPLORE_MORE].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[40px] items-center rounded border border-[#E2DDD3] bg-white px-2.5 py-1.5 text-xs font-medium leading-tight text-[#1A3C34] transition-colors hover:border-[#C98A2E]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-[#E2DDD3] pt-3">
              <Button href="/contact" variant="primary" size="md" className="w-full">
                Partner With Us
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  href={OFFICIAL_LINKS.whatsappCommunity}
                  external
                  variant="secondary"
                  size="sm"
                  className="w-full px-2.5 text-xs"
                >
                  Official Community
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </Button>
                <Button
                  href={OFFICIAL_LINKS.speakerBooth}
                  external
                  variant="secondary"
                  size="sm"
                  className="w-full px-2.5 text-xs"
                >
                  Speaker Booth
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </Button>
              </div>
            </div>
          </Container>
        </div>
      )}
    </>
  );
}
