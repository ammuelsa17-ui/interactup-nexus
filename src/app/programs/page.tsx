import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ProgramDirectory } from "@/components/programs/ProgramDirectory";

export const metadata = {
  title: "All 13 Programs & Ecosystems",
  description:
    "Explore all 13 InteractUp initiatives grouped across Soft Skills & Leadership, Careers, Entrepreneurship & Execution, and Community.",
};

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-[#101828] bg-grid-dark py-14 text-white sm:py-16">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            13 Specialized Ecosystems
          </Badge>
          <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Every InteractUp initiative, organized clearly
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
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
