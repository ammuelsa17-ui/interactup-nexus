import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ProgramDirectory } from "@/components/programs/ProgramDirectory";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "All 13 Programs & Ecosystems",
  description:
    "Explore all 13 InteractUp initiatives grouped across Soft Skills & Leadership, Careers, Entrepreneurship & Execution, and Community.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-14 text-[#1A3C34] sm:py-16">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            13 Specialized Initiatives
          </Badge>
          <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Every InteractUp initiative, organized clearly
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#525B56]">
            Search by keyword or filter across the four core pillars and target
            audiences to find the right circle for your stage.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <ProgramDirectory />
        </Container>
      </section>
    </>
  );
}
