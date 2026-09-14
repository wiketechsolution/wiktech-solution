import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import Pricing from "../components/sections/Pricing";
import CTA from "../components/sections/CTA";

export default function PricingPage() {
  return (
    <main>
      <Seo
        title="Pricing"
        description="Engagement options scoped around your goals and budget after a strategy call."
        path="/pricing"
      />
      <PageHero
        eyebrow="Investment"
        title="Investment built around your growth stage."
        description="No inflated packages — every engagement is scoped around your goals and budget after a strategy call."
        image="/backgrounds/pricing.jpg"
        crumb="Pricing"
      />
      <Pricing hideHeader />
      <CTA />
    </main>
  );
}
