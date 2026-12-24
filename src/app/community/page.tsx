import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CommunityGallery } from "@/components/community/CommunityGallery";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Community Showcase",
  description:
    "Explore InteractUp's workshop, debate, community circle, and networking formats across the student and young-professional ecosystem.",
  path: "/community",
});

export default function CommunityPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-14 text-[#1A3C34] sm:py-16">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Community Showcase
          </Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Where workshops, debates, and real connections happen
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#525B56]">
            Explore InteractUp&apos;s recurring formats across workshops,
            debates, peer circles, and cross-industry networking.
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
              variant="secondary"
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
