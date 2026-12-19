"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { OFFICIAL_LINKS } from "@/lib/constants";

const NAV_LINKS = [
  { href: "/explore", label: "Explore" },
  { href: "/programs", label: "Programs" },
  { href: "/experience-lab", label: "Experience Lab" },
  { href: "/launchpad", label: "Launchpad" },
  { href: "/community", label: "Community" },
  { href: "/colleges", label: "Colleges" },
  { href: "/partners", label: "Partners" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 h-[72px] w-full border-b border-white/10 bg-[#0B1220]/95 backdrop-blur-md">
        <Container className="flex h-full items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F36B] rounded-lg"
          aria-label="InteractUp Nexus Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C8F36B] text-[#101828]">
            <Compass className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight text-white">
              InteractUp
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8F36B]">
              Nexus
            </span>
          </span>
        </Link>

        {/* Center: Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-medium transition-colors duration-150 rounded-lg",
                  active
                    ? "text-[#C8F36B]"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#C8F36B]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={OFFICIAL_LINKS.speakerBooth}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-[#C8F36B]"
          >
            Speaker Booth
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Button href="/contact" variant="primary" size="sm">
            Get Involved
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>
      </header>

      {/* Mobile Drawer — rendered outside <header> so backdrop-blur does not trap fixed positioning */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[72px] bottom-0 z-50 overflow-y-auto border-t border-white/10 bg-[#0B1220] lg:hidden">
          <Container className="flex flex-col gap-2 py-6">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    active
                      ? "bg-[#C8F36B]/10 text-[#C8F36B]"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-5">
              <Button href="/professionals" variant="outlineLight" size="md">
                For Professionals
              </Button>
              <Button href="/founders" variant="outlineLight" size="md">
                For Founders
              </Button>
              <Button
                href={OFFICIAL_LINKS.speakerBooth}
                external
                variant="outlineLight"
                size="md"
              >
                Open Speaker Booth
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button
                href={OFFICIAL_LINKS.whatsappCommunity}
                external
                variant="primary"
                size="md"
              >
                Join Official Community
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="outlineLight" size="md">
                Get Involved / Partner
              </Button>
            </div>
          </Container>
        </div>
      )}
    </>
  );
}
