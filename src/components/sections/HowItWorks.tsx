import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOW_IT_WORKS } from "@/data/impact";

export function HowItWorks() {
  return (
    <section className="border-y border-[#E2DDD3] bg-white bg-editorial-light py-16 sm:py-20 lg:py-24">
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
              className="rounded-[18px] border border-[#E2DDD3] bg-[#F8F6F1] p-6"
            >
              <span className="inline-flex h-9 w-12 items-center justify-center rounded-lg border border-[#C98A2E]/40 bg-[#F7EFE1] text-xs font-bold text-[#8C5C14]">
                {item.step}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-[#1A3C34]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
