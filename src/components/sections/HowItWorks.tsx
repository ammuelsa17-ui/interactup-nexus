import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOW_IT_WORKS } from "@/data/impact";

export function HowItWorks() {
  return (
    <section className="border-y border-[#E4E7EC] bg-white bg-grid-light py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="From discovery to visible participation"
          description="A clear, honest flow that connects you directly to active programs and official InteractUp channels."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-[18px] border border-[#E4E7EC] bg-[#F6F7F2] p-6"
            >
              <span className="inline-flex h-9 w-12 items-center justify-center rounded-lg bg-[#101828] text-xs font-bold text-[#C8F36B]">
                {item.step}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-[#101828]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
