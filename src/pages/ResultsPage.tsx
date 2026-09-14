import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import Results from "../components/sections/Results";
import CTA from "../components/sections/CTA";

export default function ResultsPage() {
  return (
    <main>
      <Seo
        title="Results"
        description="Campaign outcomes and growth figures from WikTech Solution engagements."
        path="/results"
      />
      <PageHero
        eyebrow="The Numbers"
        title="Results speak louder than promises."
        description="A snapshot of the outcomes our strategies are built to deliver."
        image="/backgrounds/results.jpg"
        crumb="Results"
      />
      <Results hideHeader />
      <CTA />
    </main>
  );
}
