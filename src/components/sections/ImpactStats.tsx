import { Container } from "@/components/ui/Container";
import { IMPACT_METRICS } from "@/data/impact";
import { SITE_META } from "@/lib/constants";

export function ImpactStats() {
  return (
    <section className="border-y border-[#E2DDD3] bg-white py-14 sm:py-16">
      <Container>
        <div className="grid grid-cols-2 gap-8 divide-[#E2DDD3] lg:grid-cols-4 lg:divide-x">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.id} className="flex flex-col lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <span className="font-serif text-3xl font-bold tracking-tight text-[#1A3C34] sm:text-4xl lg:text-5xl">
                {metric.value.toLocaleString("en-IN")}
                <span className="text-[#C98A2E]">{metric.suffix}</span>
              </span>
              <span className="mt-2 text-sm font-semibold text-[#1C1E1C]">
                {metric.label}
              </span>
              <span className="mt-1 text-xs text-[#666F69]">{metric.note}</span>
            </div>
          ))}
        </div>
        <p className="mt-8 border-t border-[#E2DDD3] pt-4 text-xs text-[#525B56]">
          Transparency note: {SITE_META.disclaimer}
        </p>
      </Container>
    </section>
  );
}
