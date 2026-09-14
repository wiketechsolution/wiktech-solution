import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import MarketingAudit from "../components/sections/MarketingAudit";

export default function MarketingAuditPage() {
  return (
    <main>
      <Seo
        title="Free Marketing Audit"
        description="Request a free audit of your current marketing and get a clear plan for the next step."
        path="/marketing-audit"
      />
      <PageHero
        eyebrow="No-Cost Review"
        title="Get your free marketing growth audit."
        description="Tell us about your business and we'll send back a practical review of what's holding your growth back."
        image="/backgrounds/results.jpg"
        crumb="Free Audit"
      />
      <MarketingAudit hideHeader />
    </main>
  );
}
