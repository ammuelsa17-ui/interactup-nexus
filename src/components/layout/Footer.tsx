import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { InteractUpLogo } from "@/components/ui/InteractUpLogo";
import { OFFICIAL_LINKS, SITE_META } from "@/lib/constants";

const FOOTER_COLUMNS = [
  {
    title: "Organisation",
    links: [
      { label: "About InteractUp", href: "/about" },
      { label: "Initiatives Directory", href: "/programs" },
      { label: "Impact & Methodology", href: "/impact" },
      { label: "Events & Media Centre", href: "/events" },
      { label: "Leadership & Governance", href: "/leadership" },
    ],
  },
  {
    title: "Partnerships",
    links: [
      { label: "College Partnerships", href: "/colleges" },
      { label: "University Immersion", href: "/immersion" },
      { label: "Corporate & Brand Partners", href: "/partners" },
      { label: "Startup & Learning Hub", href: "/launchpad" },
      { label: "Contact & Enquiries", href: "/contact" },
    ],
  },
  {
    title: "Community & Tools",
    links: [
      { label: "Opportunity Explorer", href: "/explore" },
      { label: "Student Pathway", href: "/students" },
      { label: "Experience Lab", href: "/experience-lab" },
      { label: "Community Showcase", href: "/community" },
      { label: "Speaker Booth", href: OFFICIAL_LINKS.speakerBooth, external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-[#C98A2E] bg-[#122B25] text-[#D9E2DC]">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {/* Crisp white plate keeps an unaltered black-and-grey original logo high-contrast */}
            <Link
              href="/"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B26E]"
              aria-label="InteractUp Home"
            >
              <InteractUpLogo variant="footer" />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#C6D2CA]">
              An institutional youth-development and collaboration ecosystem
              connecting students, young professionals, colleges, and corporate
              partners across communication, leadership, and applied learning.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={OFFICIAL_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-white px-3.5 py-2 text-xs font-semibold text-[#122B25] transition-colors hover:bg-[#F8F6F1]"
              >
                Join Community
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={OFFICIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-white/25 px-3 py-2 text-xs font-medium text-white transition-colors hover:border-[#D8B26E] hover:text-[#D8B26E]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-white/25 px-3 py-2 text-xs font-medium text-white transition-colors hover:border-[#D8B26E] hover:text-[#D8B26E]"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-white/25 px-3 py-2 text-xs font-medium text-white transition-colors hover:border-[#D8B26E] hover:text-[#D8B26E]"
              >
                interactup.in
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D8B26E]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-[#C6D2CA] transition-colors hover:text-[#D8B26E]"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-[#C6D2CA] transition-colors hover:text-[#D8B26E]"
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

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#B5C4BA] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} InteractUp — Proposal &amp; Showcase
            Platform. {SITE_META.roundNote}
          </p>
          <p className="max-w-md sm:text-right">{SITE_META.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
