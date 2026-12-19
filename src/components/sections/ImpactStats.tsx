import { Container } from "@/components/ui/Container";
import { IMPACT_METRICS } from "@/data/impact";
import { SITE_META } from "@/lib/constants";

export function ImpactStats() {
  return (
    <section className="border-y border-[#E4E7EC] bg-white py-14 sm:py-16">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.id} className="flex flex-col">
              <span className="text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl lg:text-5xl">
                {metric.value.toLocaleString("en-IN")}
                <span className="text-[#7167E8]">{metric.suffix}</span>
              </span>
              <span className="mt-2 text-sm font-semibold text-[#101828]">
                {metric.label}
              </span>
              <span className="mt-1 text-xs text-[#667085]">{metric.note}</span>
            </div>
          ))}
        </div>
        <p className="mt-8 border-t border-[#E4E7EC] pt-4 text-xs text-[#667085]">
          Transparency note: {SITE_META.disclaimer}
        </p>
      </Container>
    </section>
  );
}
