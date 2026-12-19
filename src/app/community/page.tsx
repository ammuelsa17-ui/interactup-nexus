import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CommunityGallery } from "@/components/community/CommunityGallery";
import { OFFICIAL_LINKS } from "@/lib/constants";

export const metadata = {
  title: "Community Showcase",
  description:
    "Explore InteractUp's verified workshop, debate, community circle, and networking formats with honest editorial placeholders.",
};

export default function CommunityPage() {
  return (
    <>
      <section className="bg-[#101828] bg-grid-dark bg-grain py-14 text-white sm:py-16">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            Community Showcase
          </Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Where workshops, debates, and real connections happen
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Filter verified InteractUp formats across workshops, debates,
            community circles, and networking — without fabricated stock photos,
            invented dates, or fake testimonials.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              href={OFFICIAL_LINKS.whatsappCommunity}
              external
              variant="primary"
              size="md"
            >
              Join Official Community
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button
              href={OFFICIAL_LINKS.instagram}
              external
              variant="outlineLight"
              size="md"
            >
              Official Instagram
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <CommunityGallery />
        </Container>
      </section>
    </>
  );
}
