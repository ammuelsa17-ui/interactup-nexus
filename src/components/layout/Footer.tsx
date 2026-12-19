import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { OFFICIAL_LINKS, SITE_META } from "@/lib/constants";

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Opportunity Explorer", href: "/explore" },
      { label: "All 13 Programs", href: "/programs" },
      { label: "Experience Lab", href: "/experience-lab" },
      { label: "Startup & Learning Hub", href: "/launchpad" },
      { label: "Community Showcase", href: "/community" },
    ],
  },
  {
    title: "For You",
    links: [
      { label: "Students", href: "/students" },
      { label: "Professionals", href: "/professionals" },
      { label: "Founders", href: "/founders" },
      { label: "Colleges", href: "/colleges" },
      { label: "Speaker Booth", href: OFFICIAL_LINKS.speakerBooth, external: true },
    ],
  },
  {
    title: "Collaborate",
    links: [
      { label: "Corporate Partners", href: "/partners" },
      { label: "Community Impact", href: "/impact" },
      { label: "About InteractUp", href: "/about" },
      { label: "Contact & Enquiry", href: "/contact" },
      { label: "Nexus Navigator", href: "/#navigator" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1220] text-slate-300">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white"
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
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A youth opportunity, leadership, and collaboration platform
              connecting students, young professionals, colleges, brands, and
              founders through 13 specialized ecosystems.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={OFFICIAL_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C8F36B] px-4 py-1.5 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#B7E554]"
              >
                Join Official Community
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C8F36B] hover:text-[#C8F36B]"
              >
                Official Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={OFFICIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C8F36B] hover:text-[#C8F36B]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C8F36B] hover:text-[#C8F36B]"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-[#C8F36B]"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-slate-400 transition-colors hover:text-[#C8F36B]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom disclaimer & copyright */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} InteractUp Nexus. {SITE_META.roundNote}
          </p>
          <p className="max-w-md sm:text-right">{SITE_META.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
