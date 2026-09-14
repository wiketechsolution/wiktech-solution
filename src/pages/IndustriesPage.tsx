import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import Industries from "../components/sections/Industries";
import CTA from "../components/sections/CTA";

export default function IndustriesPage() {
  return (
    <main>
      <Seo
        title="Industries"
        description="Marketing and software work shaped around the customers, rules and competition of your industry."
        path="/industries"
      />
      <PageHero
        eyebrow="Who We Serve"
        title="Marketing built for your business."
        description="Every sector buys differently. We adapt the channels, creative, and funnel to how your customers actually decide."
        image="/backgrounds/services.jpg"
        crumb="Industries"
      />
      <Industries hideHeader />
      <CTA />
    </main>
  );
}
